import styles from './Skills.module.scss';

const skills = [
  {
    icon: '⬡',
    name: 'Frontend Dev',
    desc: 'React, Next.js, TypeScript. Performant, accessible interfaces built to last.',
    level: 0.95,
  },
  {
    icon: '◆',
    name: 'Backend & API',
    desc: 'Node.js, Python, PostgreSQL, MongoDB. Scalable server-side systems and RESTful APIs.',
    level: 0.90,
    delay: 1,
  },
  {
    icon: '✦',
    name: 'Cloud & DevOps',
    desc: 'AWS, Docker. Deploying and maintaining production applications with confidence.',
    level: 0.82,
    delay: 2,
  },
  {
    icon: '⬢',
    name: 'AI Integration',
    desc: 'Integrating AI models and building intelligent features that enhance user experience.',
    level: 0.78,
    delay: 3,
  },
];

export default function Skills() {
  return (
    <section className={styles.section} id="skills">
      <div className={`${styles.sectionLabel} reveal`}>Capabilities</div>
      <div className={`${styles.sectionTitle} reveal`}>
        What I <em>bring</em><br />to your project
      </div>
      <div className={styles.grid}>
        {skills.map((s) => (
          <div
            key={s.name}
            className={[
              'glass glass-hover reveal',
              s.delay ? `reveal-delay-${s.delay}` : '',
              styles.card,
            ].join(' ')}
          >
            <div className={styles.icon}>{s.icon}</div>
            <div className={styles.name}>{s.name}</div>
            <p className={styles.desc}>{s.desc}</p>
            <div className={styles.bar}>
              <div className={styles.fill} data-width={s.level} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
