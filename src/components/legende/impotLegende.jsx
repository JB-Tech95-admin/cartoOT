
export default function BusTaxiLegend() {
  const points = [
    { name: "Impôt payer", shape: "square", color: "#0011B3", size: 14 },
    { name: "Impôt non payer", shape: "square", color: "#ED051E", size: 14 },
  ];

  const renderShape = (point) => {
    const commonStyle = {
      width: point.size,
      height: point.size,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    };

    switch (point.shape) {
      case "circle":
        return (
          <div
            style={{
              ...commonStyle,
              borderRadius: "50%",
              backgroundColor: point.color,
            }}
          />
        );
      case "square":
        return (
          <div
            style={{
              ...commonStyle,
              backgroundColor: point.color,
            }}
          />
        );
      case "triangle":
        return (
          <div
            style={{
              width: 0,
              height: 0,
              borderLeft: `${point.size / 2}px solid transparent`,
              borderRight: `${point.size / 2}px solid transparent`,
              borderBottom: `${point.size}px solid ${point.color}`,
            }}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div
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
      {points.map((point) => (
        <div
          key={point.name}
          style={{ display: "flex", alignItems: "center", gap: "8px" }}
        >
          {renderShape(point)}
          <span style={{ fontSize: "0.85rem", color: "#555" }}>
            {point.name}
          </span>
        </div>
      ))}
    </div>
  );
}
