import styles from './Stats.module.scss';

const stats = [
  { num: '35+', label: 'Contracts completed' },
  { num: '4+', label: 'Years experience' },
  { num: 'AWS', label: 'Cloud certified' },
  { num: '2', label: 'Certifications' },
];

export default function Stats() {
  return (
    <div className={styles.stats}>
      {stats.map((s, i) => (
        <div
          key={s.label}
          className={`glass reveal${i > 0 ? ` reveal-delay-${i}` : ''} ${styles.card}`}
        >
          <div className={styles.num}>{s.num}</div>
          <div className={styles.label}>{s.label}</div>
        </div>
      ))}
    </div>
  );
}
