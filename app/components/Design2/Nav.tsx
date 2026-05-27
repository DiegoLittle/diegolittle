import styles from './Nav.module.scss';

export default function Nav() {
  return (
    <nav className={`glass ${styles.nav}`}>
      <a href="#" className={styles.logo}>Diego Little</a>
      <div className={styles.links}>
        <a href="#work">Work</a>
        <a href="#skills">Skills</a>
        <a href="#about">About</a>
      </div>
      <a href="#contact" className={styles.cta}>Hire me</a>
    </nav>
  );
}
