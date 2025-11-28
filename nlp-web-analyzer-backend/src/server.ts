import express, { Request, Response } from 'express';
import cors from 'cors';
import { writeFile } from 'node:fs/promises';
import { crawlSite } from './crawler.js';
import { analyzeTexts } from './nlp-client.js';

const PORT = Number(process.env.BACKEND_PORT) || 4000;
const MAX_PAGES = Number(process.env.CRAWLER_MAX_PAGES) || 200;
const CONCURRENCY = Number(process.env.CRAWLER_CONCURRENCY) || 5;
const LOG_LEVEL = process.env.LOG_LEVEL ?? 'debug';

const app = express();

app.use(cors());
app.use(express.json({ limit: '100mb' }));
app.use(express.urlencoded({ extended: true }));

app.post('/api/scan', async (req: Request, res: Response) => {
    const {
        url,
        maxPages = MAX_PAGES,
        usePuppeteer = false,
        waitForSelector = null
    } = req.body ?? {};

    if (!url) return res.status(400).json({ error: 'url required' });

    try {
        const pages = await crawlSite(url, {
            maxPages,
            usePuppeteer,
            waitForSelector,
            concurrency: CONCURRENCY
        });

        const analysis = await analyzeTexts(pages.map(p => p.text));

        const result = {
            base: url,
            pagesCrawled: pages.length,
            analysis
        };

        await writeFile(
            'last_report.json',
            JSON.stringify(result, null, 2),
            'utf-8'
        );

        if (LOG_LEVEL === 'debug') {
            console.debug('Scan result saved to last_report.json');
        }

        res.json(result);
    } catch (error) {
        console.error('Scan error:', error);
        res.status(500).json({ error: String(error) });
    }
});

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

app.listen(PORT, () => {
    console.log(`✅ Backend listening on port ${PORT}`);
});
