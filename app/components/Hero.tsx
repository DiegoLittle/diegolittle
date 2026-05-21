import glass from "@/styles/glass.module.scss";
import styles from "./Hero.module.scss";
import ProfileCard from "./ProfileCard";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={`${glass.glass} ${styles.heroCard}`}>
        <h1>
          Full-stack Software Engineer
        </h1>

        <p>
            I’m Diego, a full-stack software engineer specializing in crafting
            seamless digital experiences. With a passion for clean code and
            intuitive design, I build modern web applications that are both
            functional and visually engaging. Let’s create something amazing
            together.
        </p>

        <div className={styles.buttons}>
          {/* <a href="#projects" className={styles.primary}>View Projects</a> */}
          <a href="/contact" className={styles.secondary}>Contact Me</a>
        </div>
      </div>

      <ProfileCard />
    </section>
  );
}