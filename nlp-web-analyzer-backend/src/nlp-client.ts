const PYTHON_API_URL = process.env.PYTHON_API_URL ?? 'http://localhost:8000';

type AnalysisResult = {
    lemmas: string[];
    keywords: string[];
    [key: string]: unknown;
}

export async function analyzeTexts(texts: string[]): Promise<AnalysisResult> {
    try {
        const res = await fetch(`${PYTHON_API_URL}/analyze`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ texts })
        });

        if (!res.ok) throw new Error(`Python service error ${res.status}`);

        return (await res.json()) as AnalysisResult;
    } catch (error: any) {
        console.error('Python NLP service error:', error.message);
        return { lemmas: [], keywords: [] };
    }
}
