import './componetsStyle/ocenaWaves.css';

const WavesEffects = () => {
  return (
    <>
      {/* Ocean Waves Container */}
      <div className="ocean-container">
        {/* SVG Waves */}
        <svg className="wave-svg" viewBox="0 0 2400 300" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="oceanGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" style={{ stopColor: "#ffffff", stopOpacity: 1 }} />
              <stop offset="15%" style={{ stopColor: "#b3e5ff", stopOpacity: 0.3 }} />
              <stop offset="40%" style={{ stopColor: "#0099cc", stopOpacity: 0.6 }} />
              <stop offset="100%" style={{ stopColor: "#003366", stopOpacity: 1 }} />
            </linearGradient>
          </defs>
          <path className="wave-path-1" d="M-400,80 C200,20 800,120 1400,60 C1800,30 2200,90 2800,70 L2800,300 L-400,300 Z" />
          <path className="wave-path-2" d="M-400,100 C100,40 1000,140 1600,80 C2000,50 2400,110 2800,90 L2800,300 L-400,300 Z" />
          <path className="wave-path-3" d="M-400,120 C300,60 1200,160 1800,100 C2200,70 2600,130 2800,110 L2800,300 L-400,300 Z" />
        </svg>

        {/* Floating Elements */}
        <div className="floating-element floating-1"></div>
        <div className="floating-element floating-2"></div>
        <div className="floating-element floating-3"></div>

        {/* Shimmer Effect */}
        <div className="shimmer"></div>

        {/* Circular Wave Elements */}
        <div className="wave-circle wave-circle-1"></div>
        <div className="wave-circle wave-circle-2"></div>
        <div className="wave-circle wave-circle-3"></div>
      </div>
    </>
  );
};

export default WavesEffects;