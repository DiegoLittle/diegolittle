import glass from "@/styles/glass.module.scss";
import styles from "./Footer.module.scss";

export default function Footer() {
  return (
    <footer className={`${glass.glass} ${styles.footer}`}>
      © 2026 Diego Little — Designed with Glassmorphism
    </footer>
  );
}