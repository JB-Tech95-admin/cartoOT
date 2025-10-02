import React, { useState, useEffect } from 'react';
import { Navigation } from "lucide-react";

const MouseCoordinates = ({ mapRef }) => {
  const [position, setPosition] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isMapReady, setIsMapReady] = useState(false);
  
  // Wait for map initialization
  useEffect(() => {
    const checkMap = setInterval(() => {
      if (mapRef.current) {
        setIsMapReady(true);
        clearInterval(checkMap);
      }
    }, 100);

    return () => clearInterval(checkMap);
  }, [mapRef]);

  // Attach event listeners once map is ready
  useEffect(() => {
    if (!isMapReady || !mapRef.current) return;

    const map = mapRef.current;

    const handleMouseMove = (e) => {
      const lat = e.latlng.lat.toFixed(6);
      const lng = e.latlng.lng.toFixed(6);
      setPosition({ lat, lng });
      setIsVisible(true);
    };

    const handleMouseOut = () => {
      setIsVisible(false);
    };

    map.on('mousemove', handleMouseMove);
    map.on('mouseout', handleMouseOut);

    return () => {
      map.off('mousemove', handleMouseMove);
      map.off('mouseout', handleMouseOut);
    };
  }, [isMapReady, mapRef]);

  if (!position || !isVisible || !isMapReady) return null;

  return (
    <div style={{
      position: 'absolute',
      bottom: '16px',
      left: '16px',
      background: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(4px)',
      border: '1px solid #e5e7eb',
      borderRadius: '8px',
      padding: '8px 16px',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      zIndex: 1000,
      transition: 'all 0.2s'
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        fontSize: '0.875rem',
        fontFamily: 'monospace'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <Navigation style={{ width: '16px', height: '16px', color: '#2563eb' }} />
          <span style={{ color: '#6b7280' }}>Lat:</span>
          <span style={{ fontWeight: '600', color: '#1f2937' }}>{position.lat}°</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <span style={{ color: '#6b7280' }}>Lng:</span>
          <span style={{ fontWeight: '600', color: '#1f2937' }}>{position.lng}°</span>
        </div>
      </div>
    </div>
  );
};

export default MouseCoordinates;