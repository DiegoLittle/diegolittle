import type { CSSProperties, ReactNode } from 'react';
import styles from './Work.module.scss';

interface Project {
  tag: string;
  name: string;
  desc: string;
  tech: string[];
  c1: string;
  c2: string;
  badge?: string;
  featured?: boolean;
  delay?: number;
  icon: ReactNode;
  link?: string;
}

const projects: Project[] = [
  // {
  //   tag: 'Full-Stack · SaaS',
  //   name: 'Client Analytics Platform',
  //   desc: 'A full-stack analytics dashboard built for a logistics client — real-time data ingestion, role-based access, and a React frontend that turned raw PostgreSQL queries into actionable insight.',
  //   tech: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
  //   c1: '#0d3a5c', c2: '#1a0d4a',
  //   badge: 'Featured',
  //   featured: true,
  //   icon: (
  //     <svg width="180" height="180" viewBox="0 0 180 180" fill="none">
  //       <circle cx="90" cy="90" r="70" stroke="white" strokeWidth="1" />
  //       <circle cx="90" cy="90" r="45" stroke="white" strokeWidth="1" />
  //       <circle cx="90" cy="90" r="20" stroke="white" strokeWidth="1" />
  //       <line x1="20" y1="90" x2="160" y2="90" stroke="white" strokeWidth="1" />
  //       <line x1="90" y1="20" x2="90" y2="160" stroke="white" strokeWidth="1" />
  //     </svg>
  //   ),
  // },
  {
    tag: 'Web3 · NFTs',
    name: 'Web3 NFT Art Minting and Collection',
    desc: 'A project that allows users to mint NFT artwork using Ethereum Smart Contracts and display their NFTs on their profile page.',
    tech: ['Solidity', 'React', 'Ethers.js', 'Web3'],
    c1: '#1a0d4a', c2: '#3a0d5c',
    link: 'https://github.com/DiegoLittle/web3-nfts',
    icon: (
      <svg width="180" height="180" viewBox="0 0 180 180" fill="none">
        <polygon points="90,20 160,60 160,120 90,160 20,120 20,60" stroke="white" strokeWidth="1" fill="none" />
        <polygon points="90,45 135,70 135,110 90,135 45,110 45,70" stroke="white" strokeWidth="1" fill="none" />
        <circle cx="90" cy="90" r="15" stroke="white" strokeWidth="1" fill="none" />
        <line x1="90" y1="20" x2="90" y2="45" stroke="white" strokeWidth="1" />
        <line x1="90" y1="135" x2="90" y2="160" stroke="white" strokeWidth="1" />
        <line x1="20" y1="60" x2="45" y2="70" stroke="white" strokeWidth="1" />
        <line x1="135" y1="110" x2="160" y2="120" stroke="white" strokeWidth="1" />
        <line x1="160" y1="60" x2="135" y2="70" stroke="white" strokeWidth="1" />
        <line x1="45" y1="110" x2="20" y2="120" stroke="white" strokeWidth="1" />
      </svg>
    ),
  },
  {
    tag: 'ML · Research',
    name: 'Machine Learning Research Assistant',
    desc: 'Inspired by Arxiv-Vanity, Papers With Code, and Semantic Scholar — a platform to aid and enrich the ML research experience. Browse new papers, search, find similar work, and save papers to a personal library.',
    tech: ['Python', 'React', 'NLP', 'ArXiv API'],
    c1: '#0d3a2a', c2: '#0d4a3a',
    link: 'https://github.com/DiegoLittle/MLResearchPapers',
    icon: (
      <svg width="180" height="180" viewBox="0 0 180 180" fill="none">
        <rect x="30" y="30" width="50" height="65" stroke="white" strokeWidth="1" fill="none" />
        <rect x="40" y="40" width="30" height="4" stroke="white" strokeWidth="1" fill="none" />
        <rect x="40" y="52" width="30" height="4" stroke="white" strokeWidth="1" fill="none" />
        <rect x="40" y="64" width="20" height="4" stroke="white" strokeWidth="1" fill="none" />
        <rect x="100" y="55" width="50" height="65" stroke="white" strokeWidth="1" fill="none" />
        <rect x="110" y="65" width="30" height="4" stroke="white" strokeWidth="1" fill="none" />
        <rect x="110" y="77" width="30" height="4" stroke="white" strokeWidth="1" fill="none" />
        <rect x="110" y="89" width="20" height="4" stroke="white" strokeWidth="1" fill="none" />
        <line x1="80" y1="62" x2="100" y2="87" stroke="white" strokeWidth="1" />
        <circle cx="90" cy="140" r="18" stroke="white" strokeWidth="1" fill="none" />
        <line x1="103" y1="153" x2="118" y2="168" stroke="white" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    tag: 'Backend · Systems',
    name: 'Rust API Gateway',
    desc: 'A fast, lightweight reverse proxy written in Rust. Think mini NGINX / Kong.',
    tech: ['Rust', 'Tokio', 'HTTP', 'Proxy'],
    c1: '#3a1a0d', c2: '#5c2a0d',
    link: 'https://github.com/DiegoLittle/rust_api_gateway',
    icon: (
      <svg width="180" height="180" viewBox="0 0 180 180" fill="none">
        <rect x="20" y="70" width="40" height="40" stroke="white" strokeWidth="1" fill="none" />
        <rect x="120" y="70" width="40" height="40" stroke="white" strokeWidth="1" fill="none" />
        <rect x="70" y="40" width="40" height="30" stroke="white" strokeWidth="1" fill="none" />
        <rect x="70" y="110" width="40" height="30" stroke="white" strokeWidth="1" fill="none" />
        <line x1="60" y1="90" x2="70" y2="90" stroke="white" strokeWidth="1" />
        <line x1="110" y1="90" x2="120" y2="90" stroke="white" strokeWidth="1" />
        <line x1="90" y1="70" x2="90" y2="55" stroke="white" strokeWidth="1" />
        <line x1="90" y1="110" x2="90" y2="125" stroke="white" strokeWidth="1" />
        <circle cx="90" cy="90" r="8" stroke="white" strokeWidth="1" fill="none" />
      </svg>
    ),
  },
  // {
  //   tag: 'Backend · Data Engineering',
  //   name: 'ETL Pipeline System',
  //   desc: 'High-throughput data pipeline processing millions of events per day using Apache Kafka and Python. Deployed on AWS with automated monitoring and zero-downtime deploys.',
  //   tech: ['Python', 'Kafka', 'AWS', 'PostgreSQL'],
  //   c1: '#1a0d3a', c2: '#3a0d2a',
  //   icon: (
  //     <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
  //       <rect x="20" y="20" width="35" height="35" stroke="white" strokeWidth="1" />
  //       <rect x="65" y="20" width="35" height="35" stroke="white" strokeWidth="1" />
  //       <rect x="20" y="65" width="35" height="35" stroke="white" strokeWidth="1" />
  //       <rect x="65" y="65" width="35" height="35" stroke="white" strokeWidth="1" />
  //     </svg>
  //   ),
  // },
  // {
  //   tag: 'Frontend · E-Commerce',
  //   name: 'Storefront Rebuild',
  //   desc: 'Migrated a Vue 2 e-commerce storefront to a Next.js app with server-side rendering, improving page load times and SEO rankings for a client with 10k+ monthly visitors.',
  //   tech: ['Next.js', 'TypeScript', 'MongoDB', 'Docker'],
  //   c1: '#0d3a1a', c2: '#0d2a3a',
  //   delay: 1,
  //   icon: (
  //     <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
  //       <polygon points="60,15 105,90 15,90" stroke="white" strokeWidth="1" fill="none" />
  //       <polygon points="60,35 85,80 35,80" stroke="white" strokeWidth="1" fill="none" />
  //     </svg>
  //   ),
  // },
];

const ArrowIcon = () => (
  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

export default function Work() {
  return (
    <section className={styles.section} id="work">
      <div className={`${styles.sectionLabel} reveal`}>Selected work</div>
      <div className={`${styles.sectionTitle} reveal`}>
        Projects that <em>pushed</em><br />what&apos;s possible
      </div>
      <div className={styles.grid}>
        {projects.map((p) => (
          <div
            key={p.name}
            className={[
              'glass glass-hover reveal',
              p.delay ? `reveal-delay-${p.delay}` : '',
              styles.card,
              p.featured ? styles.featured : '',
            ].join(' ')}
            style={{ '--c1': p.c1, '--c2': p.c2 } as CSSProperties & Record<string, string>}
          >
            <div className={styles.img}>
              {p.icon}
              {p.badge && <div className={styles.badge}>{p.badge}</div>}
            </div>
            <div className={styles.body}>
              <div className={styles.tag}>{p.tag}</div>
              <div className={styles.name}>{p.name}</div>
              <p className={styles.desc}>{p.desc}</p>
              <div className={styles.footer}>
                <div className={styles.techStack}>
                  {p.tech.map((t) => (
                    <span key={t} className={styles.techPill}>{t}</span>
                  ))}
                </div>
                {p.link && (
                  <a href={p.link} target="_blank" rel="noopener noreferrer" className={styles.link}><ArrowIcon /></a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
