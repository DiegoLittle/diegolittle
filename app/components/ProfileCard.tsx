import glass from "@/styles/glass.module.scss";
import styles from "./ProfileCard.module.scss";

export default function ProfileCard() {
  return (
    <div className={`${glass.glass} ${styles.card}`}>
      <div className={styles.avatar}>D</div>

      <h2>Diego Little</h2>
      <span>Full-Stack Developer</span>

      <div className={styles.stats}>
        <div>
          <h3>35</h3>
          <p>Clients</p>
        </div>
        <div>
          <h3>3</h3>
          <p>Years</p>
        </div>
      </div>
    </div>
  );
}