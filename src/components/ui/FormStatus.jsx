function FormStatus({ status }) {
  if (!status?.message) return null;

  return (
    <p className={`form-status form-status--${status.type}`} role="status" aria-live="polite">
      {status.message}
    </p>
  );
}

export default FormStatus;
