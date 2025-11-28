import { Link } from 'react-router';
import clsx from 'clsx';

import IconLogoNlpwa from '../../assets/images/icon_logo_nlpwa.svg?react';
import IconLogoText from '../../assets/images/icon_logo_text.svg?react';

import styles from './Logo.module.scss';

function Logo({ className }: { className: string; }) {
    console.log('Logo');

    return (
        <Link
            className={clsx(
                styles.Logo,
                className
            )}
            to="/"
        >
            <IconLogoNlpwa />
            <IconLogoText />
            <span className={styles.Logo__text}>NLP Web Analyzer</span>
        </Link>
    );
}

export default Logo;
