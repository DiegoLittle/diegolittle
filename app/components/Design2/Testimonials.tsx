import type { CSSProperties } from 'react';
import styles from './Testimonials.module.scss';

const testimonials = [
    {
    quote: '"Diego is a great asset for any company to obtain! He excelled as a Full-Stack Software Engineer, Diego is very committed and diligent with his work. We would definitely recommend him for your future projects, and open positions!"',
    name: 'Upwork Client',
    role: '',
    emoji: '👨‍💻',
    c1: '#1a3a5e', c2: '#3a1a5e',
    delay: 0,
  },
  {
    quote:'"Diego was attentive to detail and very quick to make changes when requested. I would hire him again for a project, and I would also recommend Diego for future contract or full time jobs."',
    name: 'Upwork Client',
    role: '',
    emoji: '👨‍💻',
    c1: '#3a1a0d', c2: '#0d3a1a',
    delay: 1,
  },
    {
    quote:'"Diego has a high expertise and proposed very quickly solutions to be implemented with a high impact. He was also very helpful and always making sure that everything was nicely done and it fulfilled properly our needs."',
    name: 'Upwork Client',
    role: '',
    emoji: '👨‍💻',
    c1: '#0d1a4a', c2: '#4a0d3a',
    delay: 2,
  },
  {
    quote:'"Diego is a great Software Engineer! He helped us save a Demo by rebuilding some of the Backend APIs in less than 48 hours! Highly recommend Diego!"'
    ,name: 'Upwork Client',
    role: '',
    emoji: '👨‍💻',
    c1: '#1a3a1a', c2: '#3a3a0d',
    delay: 0,
  }
  // {
  //   quote: '"Alex has a rare ability to understand both the product vision and the technical constraints — and then exceed expectations on both fronts."',
  //   name: 'Sarah Chen',
  //   role: 'CPO · Luminary Studio',
  //   emoji: '🌿',
  //   c1: '#1a3a5e', c2: '#3a1a5e',
  //   delay: 0,
  // },
  // {
  //   quote: '"Our dashboard went from confusing to something our customers genuinely rave about. The difference was night and day. Worth every penny."',
  //   name: 'Marcus Okafor',
  //   role: 'CEO · Orbit Analytics',
  //   emoji: '📊',
  //   c1: '#3a1a0d', c2: '#0d3a1a',
  //   delay: 1,
  // },
  // {
  //   quote: "\"Incredibly professional, proactive with feedback, and delivered ahead of schedule. I won't hire another developer for our brand work.\"",
  //   name: 'Priya Nair',
  //   role: 'Founder · Prism AI',
  //   emoji: '✨',
  //   c1: '#0d1a4a', c2: '#4a0d3a',
  //   delay: 2,
  // },
  // {
  //   quote: '"A genuine collaborator. Alex pushed back on ideas that wouldn\'t have served users and championed ones that made the whole product better."',
  //   name: 'Tom Whitfield',
  //   role: 'Design Lead · Vantage',
  //   emoji: '🎯',
  //   c1: '#1a3a1a', c2: '#3a3a0d',
  //   delay: 0,
  // },
];

export default function Testimonials() {
  return (
    <section className={styles.section} id="about">
      <div className={`${styles.sectionLabel} reveal`}>Kind words</div>
      <div className={`${styles.sectionTitle} reveal`}>
        Clients who <em>trust</em><br />the work
      </div>
      <div className={styles.row}>
        {testimonials.map((t) => (
          <div
            key={t.name}
            className={[
              'glass glass-hover reveal',
              t.delay ? `reveal-delay-${t.delay}` : '',
              styles.card,
            ].join(' ')}
            style={{ '--c1': t.c1, '--c2': t.c2 } as CSSProperties & Record<string, string>}
          >
            <p className={styles.quote}>{t.quote}</p>
            <div className={styles.author}>
              <div
                className={styles.avatar}
                style={{ '--c1': t.c1, '--c2': t.c2 } as CSSProperties & Record<string, string>}
              >
                {t.emoji}
              </div>
              <div>
                <div className={styles.name}>{t.name}</div>
                <div className={styles.role}>{t.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
