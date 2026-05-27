'use client';

import { useState } from 'react';
import styles from './ContactForm.module.scss';

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  const handleSubmit = () => {
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <div className={`glass reveal reveal-delay-1 ${styles.form}`}>
      <div className={styles.group}>
        <label>Your name</label>
        <input type="text" placeholder="Jane Smith" />
      </div>
      <div className={styles.group}>
        <label>Email address</label>
        <input type="email" placeholder="jane@company.com" />
      </div>
      <div className={styles.group}>
        <label>Message</label>
        <textarea placeholder="Tell me about your project…" />
      </div>
      <button
        type="button"
        className={`${styles.submit}${sent ? ` ${styles.sent}` : ''}`}
        onClick={handleSubmit}
      >
        {sent ? 'Message sent ✓' : 'Send message →'}
      </button>
    </div>
  );
}
