import PQueue from 'p-queue';
import puppeteer, { Browser, Page, BrowserContext } from 'puppeteer';
import { cleanTextFromHtml, extractLinks } from './utils/html.js';

type CrawlOptions = {
    maxPages?: number;
    concurrency?: number;
    usePuppeteer?: boolean;
    waitForSelector?: string | null;
}

type CrawledPage = {
    url: string;
    text: string;
}

const DEFAULT_USER_AGENT =
    process.env.CRAWLER_USER_AGENT ??
    'CrawlerName/0.1 (+https://example.com)';
const FETCH_TIMEOUT = Number(process.env.CRAWLER_FETCH_TIMEOUT) || 10000;
const PUPPETEER_TIMEOUT =
    Number(process.env.CRAWLER_PUPPETEER_TIMEOUT) || 30000;
const MAX_PAGES = Number(process.env.CRAWLER_MAX_PAGES) || 200;
const CONCURRENCY = Number(process.env.CRAWLER_CONCURRENCY) || 5;
const WAIT_MS = Number(process.env.CRAWLER_WAIT_MS) || 500;
const WAIT_FOR_SELECTOR_TIMEOUT =
    Number(process.env.CRAWLER_WAIT_SELECTOR_TIMEOUT) || 10000;
const QUEUE_DELAY_MS = Number(process.env.CRAWLER_QUEUE_DELAY_MS) || 150;

async function tryFetch(
    url: string,
    timeout = FETCH_TIMEOUT
): Promise<string | null> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeout);

    try {
        const res = await fetch(url, {
            signal: controller.signal,
            headers: { 'User-Agent': DEFAULT_USER_AGENT }
        });

        if (res.ok && res.headers.get('content-type')?.includes('text/html')) {
            return await res.text();
        }
    } catch {
        /* ignore */
    } finally {
        clearTimeout(timer);
    }

    return null;
}

async function fetchWithPuppeteer(
    url: string,
    waitForSelector: string | null = null,
    waitMs = WAIT_MS
): Promise<string | null> {
    const browser: Browser = await puppeteer.launch({
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    try {
        const context: BrowserContext = await browser.createBrowserContext();
        const page: Page = await context.newPage();

        await page.emulate({
            userAgent: DEFAULT_USER_AGENT,
            viewport: { width: 1280, height: 800 }
        });

        await page.goto(url, {
            waitUntil: 'networkidle2',
            timeout: PUPPETEER_TIMEOUT
        });

        if (waitForSelector) {
            await page.waitForSelector(
                waitForSelector,
                { timeout: WAIT_FOR_SELECTOR_TIMEOUT }
            ).catch(() => { });
        } else {
            await new Promise((resolve) => setTimeout(resolve, waitMs));
        }

        const html = await page.content();
        await page.close();
        await context.close();
        return html;
    } catch (err) {
        console.error(`Error on load ${url}:`, err);
        return null;
    } finally {
        await browser.close();
    }
}

export async function crawlSite(
    startUrl: string,
    options: CrawlOptions = {}
): Promise<CrawledPage[]> {
    const {
        maxPages = MAX_PAGES,
        concurrency = CONCURRENCY,
        usePuppeteer = false,
        waitForSelector = null,
    } = options;

    const visited = new Set<string>();
    const queue: string[] = [startUrl];
    const pages: CrawledPage[] = [];
    const pqueue = new PQueue({ concurrency });

    while (queue.length && visited.size < maxPages) {
        const url = queue.shift()!;
        if (visited.has(url)) continue;
        visited.add(url);

        pqueue.add(async () => {
            let html: string | null = null;

            if (usePuppeteer) {
                html = await fetchWithPuppeteer(url, waitForSelector);
            } else {
                html = await tryFetch(url);

                if (!html) {
                    html = await fetchWithPuppeteer(
                        url,
                        waitForSelector
                    ).catch(() => null);
                }
            }

            if (!html) return;

            const text = cleanTextFromHtml(html);

            if (text.length > 30) pages.push({ url, text });

            const links = extractLinks(html, startUrl);

            for (const link of links) {
                if (
                    !visited.has(link) &&
                    !queue.includes(link) &&
                    visited.size + queue.length < maxPages
                ) {
                    queue.push(link);
                }
            }
        });

        await new Promise((resolve) => setTimeout(resolve, QUEUE_DELAY_MS));
    }

    await pqueue.onIdle();
    return pages;
}
