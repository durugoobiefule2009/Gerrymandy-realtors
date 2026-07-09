import { FiCheckCircle, FiHome, FiMap, FiMessageCircle } from 'react-icons/fi';
import Reveal from '../ui/Reveal.jsx';

const stats = [
  { value: '140+', label: 'Active Listings', icon: FiHome },
  { value: 'CAC', label: 'Registered Agency', icon: FiCheckCircle },
  { value: 'PH & Lagos', label: 'Premium Markets', icon: FiMap },
  { value: 'Direct', label: 'WhatsApp Access', icon: FiMessageCircle },
];

function Stats() {
  return (
    <section className="stats" aria-label="Company statistics">
      <div className="stats__grid">
        {stats.map(({ value, label, icon: Icon }, index) => (
          <Reveal as="article" className="stat-card" delay={index * 80} key={label}>
            <span className="stat-card__icon">
              <Icon aria-hidden="true" />
            </span>
            <strong>{value}</strong>
            <p>{label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default Stats;
