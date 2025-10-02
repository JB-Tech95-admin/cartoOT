import React from "react";

export default function ElectricNetworkLegend() {
  const lines = [
    {
      name: "Basse tension (BT)",
      outerColor: "#8ca262",
      innerColor: "#a6f901",
    },
    {
      name: "Moyenne tension (MT)",
      outerColor: "#dfc4c4",
      innerColor: "#e42d2d",
    },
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
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        {lines.map((line) => (
          <div
            key={line.name}
            style={{ display: "flex", alignItems: "center", gap: "8px" }}
          >
            <div
              style={{
                position: "relative",
                width: "40px",
                height: "6px",
                borderRadius: "2px",
              }}
            >
              {/* Bord extérieur */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  backgroundColor: line.outerColor,
                  borderRadius: "2px",
                }}
              />
              {/* Ligne centrale */}
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  left: 0,
                  width: "100%",
                  height: "1px",
                  backgroundColor: line.innerColor,
                  transform: "translateY(-50%)",
                }}
              />
            </div>
            <span style={{ fontSize: "0.85rem", color: "#555" }}>
              {line.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
