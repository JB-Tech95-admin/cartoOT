import React from 'react';
import "../../assets/styles/legende.css";

const PUDiLegend = () => {
  const zones = [
    // Zones résidentielles
    { code: 'URF', title: 'Zone résidentielle Forte densité', color: '#730000' },
    { code: 'URf', title: 'Zone résidentielle Faible densité', color: '#FF5BE9' },
    { code: 'URM', title: 'Zone résidentielle Moyenne densité', color: '#FF0000' },
    { code: 'ER', title: 'Zone d\'extension résidentielle', color: '#FF0000', pattern: true },
    { code: 'ER-MD', title: 'Zone d\'extension résidentielle MD', color: '#FF81A1', pattern: true },
    { code: 'ER-fD', title: 'Zone d\'extension résidentielle fD', color: '#FF5BE9', pattern: true },
    
    // Zones commerciales et industrielles
    { code: 'UCC', title: 'Corridor commercial', color: '#FFA77F' },
    { code: 'UZC', title: 'Zone commerciale', color: '#FF5500' },
    { code: 'UI', title: 'Zone industrielle', color: '#C500FF' },
    { code: 'EI', title: 'Zone d\'extension industrielle', color: '#A900E6', pattern: true },
    
    // Zones administratives et équipements
    { code: 'UA', title: 'Zone administrative', color: '#FFFF00' },
    { code: 'EA', title: 'Zone d\'extension administrative', color: '#FFFF00', pattern: true },
    { code: 'UES', title: 'Zone d\'équipement socioculturel', color: '#CCCCCC' },
    { code: 'UEL', title: 'Zone d\'équipement logistique', color: '#8A4545' },
    { code: 'UAP', title: 'Zone aéroportuaire et portuaire', color: '#CC8866' },
    
    // Zones spéciales
    { code: 'EDM', title: 'Zone de développement mixte', color: '#FF00C5' },
    { code: 'UT', title: 'Zone touristique', color: '#38A800', pattern: true },
    { code: 'UC', title: 'Cimetière', color: '#000000' },
    { code: 'UCH', title: 'Centre historique', color: '#8B008B' },
    { code: 'ZAD', title: 'Zone d\'aménagement différée', color: '#FFD700', pattern: true },
    
    // Zones militaires
    { code: 'IM', title: 'Champ militaire', color: '#73B273' },
    { code: 'EM', title: 'Équipement militaire', color: '#D3FFBE' },
    
    // Zones naturelles
    { code: 'IA', title: 'Zone agricole', color: '#4CE600' },
    { code: 'IF', title: 'Zone naturelle et forestière', color: '#5C8944' },
    { code: 'IFB', title: 'Zone naturelle et forestière boisée', color: '#468B2C' },
    { code: 'IEJ', title: 'Espace vert et jardin publics', color: '#7AF5CA' },
    
    // Zones aquatiques
    { code: 'IP', title: 'Plan d\'eau', color: '#00C5FF' },
    { code: 'IBP', title: 'Bande littorale', color: '#73DFFF' },
    { code: 'UM', title: 'Mer', color: '#005CE6' },
    
    // Zones de protection
    { code: 'IPP', title: 'Périmètre de protection', color: '#000000', pattern: true },
    { code: 'UD', title: 'Site de décharge', color: '#828282' }
  ];

  const LegendItem = ({ zone }) => {
    const style = zone.pattern
      ? {
          backgroundColor: 'transparent',
          backgroundImage: `repeating-linear-gradient(45deg, ${zone.color}, ${zone.color} 2px, transparent 2px, transparent 4px)`
        }
      : { backgroundColor: zone.color };

    return (
      <li className="pudi-legend__item">
        <div
          className={`pudi-legend__color-box ${zone.pattern ? "pudi-legend__color-box--pattern" : ""}`}
          style={style}
        />
        <div className="pudi-legend__zone-info">
          <span className="pudi-legend__zone-code">{zone.code}</span>
          <span className="pudi-legend__zone-title">{zone.title}</span>
        </div>
      </li>
    );
  };

  return (
    <div className="pudi-legend">
      <ul className="pudi-legend__list">
        {zones.map(zone => (
          <LegendItem key={zone.code} zone={zone} />
        ))}
      </ul>
    </div>
  );
};

export default PUDiLegend;
