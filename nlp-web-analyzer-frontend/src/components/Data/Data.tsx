import type { PropsWithChildren } from 'react';
import clsx from 'clsx';

import styles from './Data.module.scss';

type Props = {
    className: string;
}

function Data({
    className,
    children
}: PropsWithChildren<Props>) {
    console.log('Data');

    return (
        <pre className={clsx(
            styles.Data,
            className
        )}>
            {children}
        </pre>
    );
}

export default Data;
