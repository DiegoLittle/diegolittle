import styles from './Contact.module.scss';
import ContactForm from './ContactForm';

const contactLinks = [
  { icon: '✉', href: 'mailto:diegochelittle@gmail.com', label: 'diegochelittle@gmail.com' },
  { icon: '☎', href: 'tel:+15125714022', label: '+1 512 571 4022' },
  { icon: 'in', href: '#', label: 'linkedin.com/in/diegolittle' },
  { icon: '⌥', href: '#', label: 'github.com/diegolittle' },
];

export default function Contact() {
  return (
    <section className={styles.section} id="contact">
      <div className={`${styles.sectionLabel} reveal`}>Let&apos;s collaborate</div>
      <div className={`${styles.sectionTitle} reveal`}>
        Ready to build<br /><em>something great?</em>
      </div>
      <div className={styles.wrapper}>
        <div className={`glass reveal ${styles.info}`}>
          <h3>Get in touch</h3>
          <p>
            Open to freelance projects, full-time roles, and interesting conversations.
            Response guaranteed within 24 hours.
          </p>
          <div className={styles.links}>
            {contactLinks.map((l) => (
              <a key={l.label} href={l.href} className={styles.link}>
                <div className={styles.linkIcon}>{l.icon}</div>
                {l.label}
              </a>
            ))}
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
