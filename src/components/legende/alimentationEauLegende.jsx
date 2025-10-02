import React from "react";

const WaterNetworkLegend = () => {
  const materials = [
    { name: "Galva", color: "#00c195", outline: "#25eabd" },
    { name: "Fonte", color: "#24599c", outline: "#026aee" },
    { name: "PVC", color: "#35b2d7", outline: "#00b9f0" },
    { name: "Autre", color: "#9ace81", outline: "#6eeb2f" },
  ];

  return (
    <div
      className="legend-drawer"
      style={{
          marginTop: '12px',
          padding: '12px',
          background: 'rgba(245, 245, 245, 0.95)',
          border: '1px solid #e0e0e0',
          borderRadius: '8px',
          overflow: 'hidden',
          animation: 'slideDown 0.3s ease-out'
        }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        {materials.map((mat) => (
          <div
            key={mat.name}
            style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
          >
            <div
              style={{
                width: '20px',
                height: '3px',
                backgroundColor: mat.color,
                borderTop: `0.5px solid ${mat.outline}`,
                borderBottom: `0.5px solid ${mat.outline}`,
                borderRadius: '2px',
              }}
            />
            <span style={{ fontSize: '0.8rem', color: '#555' }}>{mat.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WaterNetworkLegend;
