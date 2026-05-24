import glass from "../styles/glass.module.scss";
import styles from "./Nav.module.scss";

export default function Nav() {
  return (
    <nav className={`${glass.glass} ${styles.nav}`}>
      <div className={styles.logo}>DIEGO LITTLE</div>

      <div className={styles.links}>
        <a href="/">Home</a>
        {/* <a href="#projects">Projects</a> */}
        <a href="/contact">Contact</a>
      </div>
    </nav>
  );
}