import Reveal from '../ui/Reveal.jsx';

function StatCard({ label, value, icon: Icon, delay }) {
  return (
    <Reveal as="article" className="dashboard-stat" delay={delay}>
      <span className="dashboard-stat__icon" aria-hidden="true">
        <Icon />
      </span>
      <div>
        <strong>{value}</strong>
        <p>{label}</p>
      </div>
    </Reveal>
  );
}

export default StatCard;
