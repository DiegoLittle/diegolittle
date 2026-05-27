import styles from './Background.module.scss';

export default function Background() {
  return (
    <div className={styles.bg}>
      <div className={`${styles.orb} ${styles.orb1}`} />
      <div className={`${styles.orb} ${styles.orb2}`} />
      <div className={`${styles.orb} ${styles.orb3}`} />
      <div className={`${styles.orb} ${styles.orb4}`} />
    </div>
  );
}
