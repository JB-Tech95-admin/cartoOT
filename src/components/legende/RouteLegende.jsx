import React from "react";

export default function RouteLegende() {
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
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <div style={{
          width: '20px',
          height: '3px',
          background: '#feb6b6',
          borderRadius: '2px'
        }}></div>
        <span style={{ fontSize: '0.8rem', color: '#555' }}>Route Nationale</span>
      </div>
                      
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <div style={{
          width: '20px',
          height: '3px',
          background: '#e0a49f',
          borderRadius: '2px'
        }}></div>
        <span style={{ fontSize: '0.8rem', color: '#555' }}>Primaire</span>
      </div>
                      
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <div style={{
          width: '20px',
          height: '3px',
          background: '#c5e1b4',
          borderRadius: '2px'
        }}></div>
        <span style={{ fontSize: '0.8rem', color: '#555' }}>Secondaire</span>
      </div>
                      
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{
            width: '20px',
            height: '3px',
            background: '#eabade',
            borderRadius: '2px'
          }}></div>
          <span style={{ fontSize: '0.8rem', color: '#555' }}>Tertiaire</span>
        </div>
                      
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{
            width: '20px',
            height: '0',
            borderTop: '3px dashed #000000', // ligne en pointillés
          }}></div>
          <span style={{ fontSize: '0.8rem', color: '#555' }}>Chemin de fer</span>
        </div>

                      
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{
            width: '20px',
            height: '3px',
            background: '#808080',
            borderRadius: '2px'
          }}></div>
          <span style={{ fontSize: '0.8rem', color: '#555' }}>Autre route</span>
        </div>
      </div>
    </div>
  );
}