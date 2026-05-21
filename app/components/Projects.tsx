const cards = [
  { title: 'UI/UX Design', desc: 'Modern user interfaces with smooth interactions, clean spacing, and premium aesthetics.', tag: 'Figma' },
  { title: 'Frontend Development', desc: 'Responsive and high-performance websites built with HTML, CSS, JavaScript, and React.', tag: 'React' },
  { title: 'Brand Identity', desc: 'Cohesive visual systems that create memorable and recognizable digital brands.', tag: 'Creative' },
];

export default function Projects() {
  return (
    <>
      {cards.map((c) => (
        <div key={c.title} className="card glass">
          <h3>{c.title}</h3>
          <p>{c.desc}</p>
          <div className="tag">{c.tag}</div>
        </div>
      ))}
    </>
  );
}
