import Button from './Button.jsx';
import Reveal from './Reveal.jsx';

function EmptyState({ icon: Icon, title, description, actionLabel, onAction, actionTo }) {
  return (
    <Reveal className="empty-state">
      {Icon && (
        <span className="empty-state__icon" aria-hidden="true">
          <Icon />
        </span>
      )}
      <h3>{title}</h3>
      {description && <p>{description}</p>}
      {actionLabel && onAction && (
        <Button variant="primary" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
      {actionLabel && actionTo && (
        <Button variant="primary" to={actionTo}>
          {actionLabel}
        </Button>
      )}
    </Reveal>
  );
}

export default EmptyState;
