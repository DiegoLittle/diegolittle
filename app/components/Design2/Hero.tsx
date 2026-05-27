import styles from './Hero.module.scss';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        <div className={styles.tag}>Available for freelance · 2026</div>
        <h1>
          Full-Stack<br />
          <em>Developer</em><br />
          &amp; Engineer
        </h1>
        <p className={styles.sub}>
          Full-stack engineer with 4+ years building robust web applications —
          from React frontends to Python backends, deployed on AWS.
        </p>
        <div className={styles.btns}>
          <a href="#work" className={styles.btnPrimary}>View my work</a>
          <a href="#contact" className={styles.btnGhost}>Get in touch</a>
        </div>
      </div>
      <div className={styles.scrollHint}>
        <div className={styles.scrollLine} />
        scroll
      </div>
    </section>
  );
}
