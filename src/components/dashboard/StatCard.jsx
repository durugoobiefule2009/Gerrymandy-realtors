import { Link } from 'react-router-dom';
import Reveal from '../ui/Reveal.jsx';

function StatCard({ label, value, icon: Icon, delay, to }) {
  const content = (
    <>
      <span className="dashboard-stat__icon" aria-hidden="true">
        <Icon />
      </span>
      <div>
        <strong>{value}</strong>
        <p>{label}</p>
      </div>
    </>
  );

  return (
    <Reveal
      as={to ? Link : 'article'}
      to={to}
      className={`dashboard-stat${to ? ' dashboard-stat--link' : ''}`}
      delay={delay}
    >
      {content}
    </Reveal>
  );
}

export default StatCard;
