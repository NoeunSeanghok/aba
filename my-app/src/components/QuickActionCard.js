import "./QuickActionCard.css";

export default function QuickActionCard({ title, description, color }) {
  return (
    <div className="quick-card" style={{ background: color }}>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}
