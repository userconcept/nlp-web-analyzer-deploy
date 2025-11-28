import type { PropsWithChildren } from 'react';
import clsx from 'clsx';

import styles from './ResultError.module.scss';

type Props = {
    className: string;
}

function ResultError({
    className,
    children
}: PropsWithChildren<Props>) {
    console.log('ResultError');

    return (
        <p className={clsx(
            styles.ResultError,
            className
        )}>
            {children}
        </p>
    );
}

export default ResultError;
