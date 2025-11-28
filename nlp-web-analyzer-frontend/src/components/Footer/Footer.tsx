import Logo from '../Logo/Logo.tsx';
import NavFooter from '../NavFooter/NavFooter.tsx';
import Copyright from '../Copyright/Copyright.tsx';

import styles from './Footer.module.scss';

function Footer() {
    console.log('Footer');

    return (
        <footer className={styles.Footer}>
            <div className={styles.Footer__container}>
                <Logo className={styles.Footer__Logo} />
                <NavFooter className={styles.Footer__NavFooter} />
                <Copyright className={styles.Footer__Copyright} />
            </div>
        </footer>
    );
}

export default Footer;
