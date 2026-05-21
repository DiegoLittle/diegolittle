import glass from "@/styles/glass.module.scss";
import styles from "./FeatureGrid.module.scss";

export default function FeatureGrid() {
  return (
    <section id="projects" className={styles.grid}>
      {[
        {
          title: "Full-stack Development",
          // Full-stack Next.js/React, NodeJS/Python, and React Native developer
          desc: "Next.js/React, NodeJS/Python, and React Native builds.",
          tag: "Full-stack",
        },
        {
          title: "Cloud & DevOps",
          desc: "AWS Cloud Architecture and DevOps Practices",
          tag: "Cloud",
        },
        {
          title: "AI Engineering",
          desc: "Integrating AI models into applications like ChatGPT, Claude, and Gemini.",
          tag: "AI",
        },
      ].map((item) => (
        <div key={item.title} className={`${glass.glass} ${styles.card}`}>
          <h3>{item.title}</h3>
          <p>{item.desc}</p>
          <span>{item.tag}</span>
        </div>
      ))}
    </section>
  );
}