import styles from './Footer.module.scss';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <span className={styles.name}>Diego Little</span>
      {' '}— Designed &amp; built with care · 2026 · All rights reserved
    </footer>
  );
}
