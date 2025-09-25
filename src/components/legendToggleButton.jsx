export const LegendToggleButton = ({ isVisible, onClick }) => (
  <button
    className="legend-toggle-btn"
    onClick={onClick}
    title="Afficher/Masquer la légende"
    style={{
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      padding: '4px',
      marginLeft: 'auto',
      color: isVisible ? '#269745' : '#666',
      transition: 'color 0.3s ease',
      borderRadius: '4px'
    }}
    onMouseEnter={(e) => { if (!isVisible) e.target.style.backgroundColor = 'rgba(38, 151, 69, 0.1)'; }}
    onMouseLeave={(e) => { e.target.style.backgroundColor = 'transparent'; }}
  >
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
      <line x1="9" y1="9" x2="15" y2="9"/>
      <line x1="9" y1="12" x2="15" y2="12"/>
      <line x1="9" y1="15" x2="15" y2="15"/>
      <line x1="5" y1="9" x2="5.01" y2="9"/>
      <line x1="5" y1="12" x2="5.01" y2="12"/>
      <line x1="5" y1="15" x2="5.01" y2="15"/>
    </svg>
  </button>
);