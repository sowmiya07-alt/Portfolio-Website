import React from 'react';
import { Link } from 'react-router-dom';

// CV hosted on Google Drive
const CV = 'https://drive.google.com/uc?export=download&id=15ZgEB3QZSTEb2Y-3ajrTFi4qZjuocCIh';

const CTA = () => {
  return (
    <div className="cta">
      <a href={CV} download className="btn">
        Download CV
      </a>
      <Link to="/about?chat=open" className="btn btn-primary">
        Let's talk
      </Link>
    </div>
  );
};

export default CTA;
