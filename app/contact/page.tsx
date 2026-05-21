import Nav from "@/components/Nav";
import glass from "@/styles/glass.module.scss";
import styles from "./page.module.scss";

export default function ContactPage() {
  return (
    <div className="container">
      <Nav />

      <main className={styles.main}>
        <section className={`${glass.glass} ${styles.intro}`}>
          <h1>Contact</h1>
          <p>
            Let’s build something beautiful together. Reach out with a message
            or connect over email for collaborations, freelance work, or new
            product ideas.
          </p>

          <div className={styles.details}>
            <div>
              <strong>Email</strong>
              <a href="mailto:diegochelittle@gmail.com">diegochelittle@gmail.com</a>
            </div>
            <div>
              <strong>Location</strong>
              <span>Remote / Worldwide</span>
            </div>
          </div>
        </section>

        <section className={`${glass.glass} ${styles.formCard}`}>
          <h2>Send a message</h2>
          <form className={styles.form}>
            <label>
              Name
              <input type="text" placeholder="Your name" />
            </label>

            <label>
              Email
              <input type="email" placeholder="you@example.com" />
            </label>

            <label>
              Message
              <textarea rows={6} placeholder="Tell me about your project..." />
            </label>

            <button type="submit" className={styles.submit}>
              Send Message
            </button>
          </form>
        </section>
      </main>
    </div>
  );
}
