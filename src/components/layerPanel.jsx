import { Sliders } from "lucide-react";

const layers = [
  { key: "occupationSol", label: "Occupation du sol" },
  { key: "voirie", label: "Voirie" },
  { key: "arrondissements", label: "Arrondissements" },
  { key: "fokontany", label: "Fokontany" },
  { key: "alimentation_eau", label: "Réseau eau" },
  { key: "infrastructure_eau", label: "Infrastructure eau" },
  { key: "reseau_electrique", label: "Électricité" },
  { key: "bus_taxi", label: "Bus et Taxi" },
  { key: "fianara_batiment", label: "Bâtiments" },
];

const LayerPanel = ({ layerOpacities, setLayerOpacities }) => {
  return (
    <div className="layer-panel">
      <h3><Sliders size={16} /> Opacité des couches</h3>
      {layers.map(({ key, label }) => (
        <div key={key} className="layer-item">
          <label>{label}</label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={layerOpacities[key]}
            onChange={(e) =>
              setLayerOpacities({ ...layerOpacities, [key]: parseFloat(e.target.value) })
            }
          />
        </div>
      ))}
    </div>
  );
};

export default LayerPanel;
