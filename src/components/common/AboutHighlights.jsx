import { FiBriefcase, FiCheckCircle, FiMapPin } from 'react-icons/fi';
import { companyInfo } from '../../data/company.js';

function AboutHighlights() {
  return (
    <div className="about-preview__highlights">
      <span>
        <FiCheckCircle aria-hidden="true" />
        CAC Registration: {companyInfo.registration}
      </span>
      <span>
        <FiMapPin aria-hidden="true" />
        Office: {companyInfo.address}
      </span>
      <span>
        <FiBriefcase aria-hidden="true" />
        Residential and investment property advisory
      </span>
    </div>
  );
}

export default AboutHighlights;
