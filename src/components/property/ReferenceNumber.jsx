import { FiHash } from 'react-icons/fi';

function ReferenceNumber({ reference }) {
  return (
    <span className="reference-number">
      <FiHash aria-hidden="true" />
      Ref: {reference}
    </span>
  );
}

export default ReferenceNumber;
