import React, { useState } from 'react';
import axios from 'axios';

import Title from '../Title/Title.tsx';
import Text from '../Text/Text.tsx';
import Input from '../Input/Input.tsx';
import Button from '../Button/Button.tsx';
import ResultError from '../ResultError/ResultError.tsx';
import Result from '../Result/Result.tsx';

import type { ScanResultType } from '../../types/ScanResult.types.ts';

import styles from './Intro.module.scss';

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:4000/api';

const urlPattern: string = '^https?://.+';

function Intro() {
    console.log('Intro');

    const [url, setUrl] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<ScanResultType | null>(null);
    const [error, setError] = useState('');

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (!url) return;

        setLoading(true);
        setError('');
        setResult(null);

        try {
            const res = await axios.post(`${API_URL}/scan`, {
                url,
                maxPages: 5,
            });

            setResult(res.data);
        } catch (err) {
            console.error(err);
            setError('Error in website analysis');
        } finally {
            setLoading(false);
        }
    }

    return (
        <section className={styles.Intro}>
            <div className={styles.Intro__container}>
                <Title
                    className={styles.Intro__Title}
                    tag="h1"
                    size="h1"
                >
                    🧠 NLP Web Analyzer
                </Title>
                <Text
                    className={styles.Intro__Text}
                >
                    Enter website URL for analysis:
                </Text>
                <form onSubmit={handleSubmit}>
                    <Input
                        className={styles.Intro__Input}
                        color="primary"
                        type="url"
                        inputMode="url"
                        id="input-intro-url"
                        name="input-intro-url"
                        value={url}
                        onChange={e => setUrl(e.target.value)}
                        autoComplete="off"
                        pattern={urlPattern}
                        placeholder="https://example.com"
                        required
                    />
                    <Button // TODO: validation
                        className={styles.Intro__Button}
                        color="primary"
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? 'Analyzing...' : 'Start analysis'}
                    </Button>
                </form>

                {error && (
                    <ResultError
                        className={styles.Intro__ResultError}
                    >
                        {error}
                    </ResultError>
                )}

                {result && (
                    <Result
                        className={styles.Intro__Result}
                        base={result.base}
                        pagesCrawled={result.pagesCrawled}
                    >
                        {JSON.stringify(result.analysis, null, 2)}
                    </Result>
                )}
            </div>
        </section>
    );
}

export default Intro;
