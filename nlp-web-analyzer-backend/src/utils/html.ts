import * as cheerio from 'cheerio';

export function cleanTextFromHtml(html: string): string {
    const $ = cheerio.load(html);
    $('script, style, noscript, header, footer, svg, img, [aria-hidden=true]')
        .remove();
    return $('body').text().replace(/\s+/g, ' ').trim();
}

export function extractLinks(html: string, base: string): string[] {
    const $ = cheerio.load(html);
    const baseHost = new URL(base).host;
    const links = new Set<string>();

    $('a[href]').each((_, el) => {
        const href = $(el).attr('href');

        if (!href || /^(mailto|tel|javascript):/.test(href)) return;

        try {
            const abs = new URL(href, base).href.split('#')[0];
            if (new URL(abs).host === baseHost) links.add(abs);
        } catch {
            /* ignore invalid urls */
        }
    });

    return Array.from(links);
}
