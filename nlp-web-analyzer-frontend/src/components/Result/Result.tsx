import type { PropsWithChildren } from 'react';
import clsx from 'clsx';

import Title from '../Title/Title.tsx';
import Text from '../Text/Text.tsx';
import Data from '../Data/Data.tsx';

import styles from './Result.module.scss';

type Props = {
    className: string;
    base: string;
    pagesCrawled: number;
}

function Result({
    className,
    base,
    pagesCrawled,
    children
}: PropsWithChildren<Props>) {
    console.log('Result');

    return (
        <div className={clsx(
            styles.Result,
            className
        )}>
            <Title
                className={styles.Result__Title}
                tag="h2"
                size="h1"
            >
                Result of analysis
            </Title>
            <Text
                className={styles.Result__Text}
            >
                <strong>Website:</strong>
                <span> {base}</span>
            </Text>
            <Text
                className={styles.Result__Text}
            >
                <strong>Pages processed:</strong>
                <span> {pagesCrawled}</span>
            </Text>
            <Data
                className={styles.Result__Data}
            >
                {children}
            </Data>
        </div>
    );
}

export default Result;
