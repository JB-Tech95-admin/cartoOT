// src/components/Carte/Carte.jsx
import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-draw/dist/leaflet.draw.css";
import { MapPin, Camera, Layers, Eye, EyeOff, X } from "lucide-react";
import markerIconPng from "leaflet/dist/images/marker-icon.png";
import markerShadowPng from "leaflet/dist/images/marker-shadow.png";

//leaflet-draw et turf : calcul distance et surface
import "leaflet-draw";
import * as turf from "@turf/turf";

//mouse coordinate
import MouseCoordinates from "../components/mouseCoordinate";

// Hooks
import { useFokontany } from "../hooks/useFokontany";
import { useMapCapture } from "../hooks/useCapture";
import { useMapLayers } from "../hooks/useMapLayer";
import { useMapControls } from "../hooks/useMapControl";
//import { useAreaMeasurement } from "../hooks/useAreaMeasurement";

// Services WFS/WMS (remplace les anciens services SQL)
import { fetchFeatureInfo } from "../service/wfsService"; // Utilise WMS GetFeatureInfo + fallback WFS
import { fetchFokontanyByName } from "../service/wfsService"; // Déjà en WFS

// Utils
import { getBoundsFromGeoJSON } from "../utils/mapUtils";

// UI
import { Header } from "../components/carteHeader";
import { LegendToggleButton } from "../components/legendToggleButton";

// Légendes
import PudiLegende from "../components/legende/PudiLegende";
import RouteLegende from "../components/legende/RouteLegende";
import WaterNetworkLegende from "../components/legende/alimentationEauLegende";
import ReseauElectriqueLegende from "../components/legende/reseauElectrique";
import InfrastructureEauLegende from "../components/legende/infrastructureEauLegende";
import BusTaxiLegend from "../components/legende/busLegende";
import ImpotLegende from "../components/legende/impotLegende";

// Couches WMS (déjà configurées pour WMS/WFS)
import {
  occupationSol,
  voirie,
  arrondissements,
  fokontany,
  alimentation_eau,
  infrastructure_eau,
  reseau_electrique,
  bus_taxi,
  fianara_batiment,
} from "../layers/CoucheWMS";

// Styles
import "../assets/styles/ModernStyle.css";

const customIcon = L.icon({
  iconUrl: markerIconPng,
  shadowUrl: markerShadowPng,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

export default function Carte() {
  const [filter, setFilter] = useState("");
  const [showLayerPanel, setShowLayerPanel] = useState(false);
  const [showVoirieLegend, setShowVoirieLegend] = useState(false);
  const [showPudiLegend, setShowPudiLegend] = useState(false);
  const [showAlimentationEau, setShowAlimentationEau] = useState(false);
  const [showReseauElec, setShowReseauElec] = useState(false);
  const [showInfraEau, setShowInfraEau] = useState(false);
  const [showBusTaxi, setShowBusTaxi] = useState(false);
  const [showImpot, setShowImpot] = useState(false);

  const mapRef = useRef(null);
  const resultRef = useRef(null);
  const popupRef = useRef(null);
  const markerRef = useRef(null);

  const { fokontanyNames, isLoading } = useFokontany();
  const { captureStatus, captureMap } = useMapCapture();
  const { isZooming, setIsZooming, resetView, toggleFullscreen } =
    useMapControls(mapRef);
  const {
    layerOpacities,
    layerVisibility,
    layersRef,
    handleOpacityChange,
    toggleLayerVisibility,
    resetOpacities,
  } = useMapLayers(mapRef);

  const legendStates = {
    occupationSol: [showPudiLegend, setShowPudiLegend, <PudiLegende />],
    voirie: [showVoirieLegend, setShowVoirieLegend, <RouteLegende />],
    alimentation_eau: [
      showAlimentationEau,
      setShowAlimentationEau,
      <WaterNetworkLegende />,
    ],
    reseau_electrique: [
      showReseauElec,
      setShowReseauElec,
      <ReseauElectriqueLegende />,
    ],
    infrastructure_eau: [
      showInfraEau,
      setShowInfraEau,
      <InfrastructureEauLegende />,
    ],
    bus_taxi: [showBusTaxi, setShowBusTaxi, <BusTaxiLegend />],
    fianara_batiment: [showImpot, setShowImpot, <ImpotLegende />],
  };

  // 🔥 Initialisation de la carte
  useEffect(() => {
    if (mapRef.current) return;

    const map = L.map("mapid").setView([-21.453611, 47.085833], 12.5);

    // Couche OpenStreetMap
    const osm = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; <a href='https://www.openstreetmap.org/copyright'>OpenStreetMap</a>",
    });

    // Couche Google Satellite
    const satellite = L.tileLayer("https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}", {
      attribution: "&copy; <a href='https://www.google.com/earth/'>Google</a>",
    });

    // Par défaut, afficher OSM
    osm.addTo(map);

    // Contrôle de couches (permet de basculer entre fonds de carte)
    const baseMaps = {
      "OpenStreetMap": osm,
      "Google Satellite": satellite,
    };

    L.control.layers(baseMaps).addTo(map);

    const drawnItems = new L.FeatureGroup();
    map.addLayer(drawnItems);

    const drawControl = new L.Control.Draw({
      edit: { featureGroup: drawnItems },
      draw: {
        polygon: true,
        polyline: true,
        marker: false,
        circle: false,
        rectangle: false,
        circlemarker: false,
      },
    });
    map.addControl(drawControl);

    let clickPoints = [];
    let distanceLine = null;

    map.on(L.Draw.Event.CREATED, (event) => {
      const layer = event.layer;
      drawnItems.addLayer(layer);

      // 🔸 Polygone
      if (layer instanceof L.Polygon) {
        const geojson = layer.toGeoJSON();
        const area = turf.area(geojson);
        const measureInfo = `Surface : ${area.toFixed(2)} m² (${(
          area / 10000
        ).toFixed(2)} ha)`;
        layer.bindPopup(measureInfo).openPopup();
      }

      if (layer instanceof L.Polyline && !(layer instanceof L.Polygon)) {
        const geojson = layer.toGeoJSON();
        const length = turf.length(geojson, { units: "kilometers"});
        const measureInfo = `Distance : ${length.toFixed(2)} km`;
        layer.bindPopup(measureInfo).openPopup();
      }

      // 🔸 Point
      if (layer instanceof L.Marker) {
        clickPoints.push(layer.getLatLng());

        // Toujours garder seulement les 2 derniers points
        if (clickPoints.length > 2) clickPoints.shift();

        // Supprimer l’ancienne ligne si elle existe
        if (distanceLine) {
          map.removeLayer(distanceLine);
        }

        // Créer la ligne entre les 2 derniers points
        if (clickPoints.length === 2) {
          const from = turf.point([clickPoints[0].lng, clickPoints[0].lat]);
          const to = turf.point([clickPoints[1].lng, clickPoints[1].lat]);
          const distance = turf.distance(from, to, { units: "kilometers" });

          distanceLine = L.polyline(clickPoints, {
            color: "red",
            dashArray: "4",
          }).addTo(map);

          const popupContent = `
            <b>Distance entre 2 points :</b> ${distance.toFixed(3)} km<br/>
            <b>Point 1 :</b> [${clickPoints[0].lat.toFixed(
              5
            )}, ${clickPoints[0].lng.toFixed(5)}]<br/>
            <b>Point 2 :</b> [${clickPoints[1].lat.toFixed(
              5
            )}, ${clickPoints[1].lng.toFixed(5)}]
          `;

          distanceLine.bindPopup(popupContent).openPopup();
          resultRef.current.innerHTML = popupContent;
        }
      }
    } );    

    // Ajout initial des couches WMS
    const initialLayers = {
      occupationSol,
      voirie,
      arrondissements,
      fokontany,
      alimentation_eau,
      infrastructure_eau,
      reseau_electrique,
      bus_taxi,
      fianara_batiment,
    };

    Object.entries(initialLayers).forEach(([key, layer]) => {
      layersRef.current[key] = layer;
      if (layerVisibility[key]) {
        map.addLayer(layer);
        layer.setOpacity(layerOpacities[key]);
      }
    });

    mapRef.current = map;

    // Gestion du clic (désactivée pendant la mesure)
    // Gestion du clic (désactivée pendant la mesure)
    const handleClick = async (e) => {
      // if (isMeasuring) return;

      if (popupRef.current) mapRef.current.closePopup(popupRef.current);
      if (markerRef.current) mapRef.current.removeLayer(markerRef.current);

      mapRef.current.setView(e.latlng, mapRef.current.getMaxZoom());
      markerRef.current = L.marker(e.latlng, { icon: customIcon }).addTo(
        mapRef.current
      );

      try {
        // ✅ Interroger les 3 couches via WMS GetFeatureInfo
        const prescriptionData = await fetchFeatureInfo(
          occupationSol,
          mapRef.current,
          e.latlng
        );
        const impotData = await fetchFeatureInfo(
          fianara_batiment,
          mapRef.current,
          e.latlng
        );
        const fokontanyData = await fetchFeatureInfo(
          fokontany,
          mapRef.current,
          e.latlng
        ); // ← NOUVEAU

        // Fusionner toutes les propriétés
        const allProps = {
          ...prescriptionData,
          ...impotData,
          ...fokontanyData, // ← Ajoute fokontany, commune, region
        };

        // Construire les champs
        let zoning = allProps.zonage2035 || "";
        let prescription = [allProps.categorie, allProps.reglement]
          .filter(Boolean)
          .join("<br>");

        // ✅ Extraire les attributs administratifs (priorité à fokontanyData)
        const fokontanyAttrs = {};
        ["region", "commune", "fokontany"].forEach((key) => {
          // On cherche d'abord dans fokontanyData, puis ailleurs
          if (fokontanyData?.[key]) {
            fokontanyAttrs[key] = fokontanyData[key];
          } else if (allProps[key]) {
            fokontanyAttrs[key] = allProps[key];
          }
        });

        // Si aucune donnée utile, on sort
        if (
          !zoning &&
          !prescription &&
          Object.keys(fokontanyAttrs).length === 0 &&
          !impotData
        ) {
          return;
        }

        let popupHTML = `
        <div class="popup-header" style="display:flex;justify-content:space-between;align-items:center;background:linear-gradient(135deg,#269745,#388E3C);color:white;padding:12px 16px;font-weight:700;">
          <span>Information sur la zone</span>
          <button onclick="this.closest('.leaflet-popup').remove()" style="background:none;border:none;color:white;font-size:20px;cursor:pointer;padding:0;width:24px;height:24px;"></button>
        </div>
        <div class="popup-body fluid-display" style="padding:16px;">
      `;

        if (zoning) {
          popupHTML += `<div class="attribute-card"><div class="attribute-label">zoning</div><div class="attribute-value">${zoning}</div></div>`;
        }
        if (prescription) {
          popupHTML += `<div class="attribute-card"><div class="attribute-label">prescription d'urbanisme</div><div class="attribute-value">${prescription}</div></div>`;
        }
        for (const [key, value] of Object.entries(fokontanyAttrs)) {
          popupHTML += `<div class="attribute-card"><div class="attribute-label">${key}</div><div class="attribute-value">${
            value || "N/A"
          }</div></div>`;
        }

        // Infos fiscales si disponibles
        if (impotData) {
          if (impotData.numero_fiscal) {
            popupHTML += `<div class="attribute-card"><div class="attribute-label">Numéro fiscal</div><div class="attribute-value">${impotData.numero_fiscal}</div></div>`;
          }
          if (impotData.valeur_locative) {
            popupHTML += `<div class="attribute-card"><div class="attribute-label">Valeur locative</div><div class="attribute-value">${impotData.valeur_locative}</div></div>`;
          }
        }

        popupHTML += "</div>";

        popupRef.current = L.popup({
          maxWidth: 450,
          minWidth: 350,
          className: "custom-popup",
        })
          .setLatLng(e.latlng)
          .setContent(popupHTML)
          .openOn(mapRef.current);
      } catch (err) {
        console.error("Erreur WFS/WMS:", err);
      }
    };
    map.on("click", handleClick);

    return () => {
      map.off("click", handleClick);
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
    }, [layerVisibility, layerOpacities]);
  // 

  const handleFokontanySelect = async (nom) => {
    if (!nom) return;
    setIsZooming(true);
    setFilter(nom);

    const feature = await fetchFokontanyByName(nom);
    const bounds = getBoundsFromGeoJSON(feature);
    if (bounds) {
      mapRef.current.fitBounds(bounds, { padding: [5, 5], maxZoom: 20 });
    }
    setTimeout(() => setIsZooming(false), 500);
  };

  return (
    <div className="modern-carte-container">
      <Header />

      {/* Barre de contrôle */}
      <div className="control-panel">
        <div className="control-item">
          <div className="control-label">
            <MapPin size={16} />
            <span>Fokontany</span>
          </div>
          <div className="select-wrapper">
            <select
              className="modern-select"
              onChange={(e) => handleFokontanySelect(e.target.value)}
              value={filter}
              disabled={isZooming}
            >
              <option value="">Sélectionner un Fokontany</option>
              {fokontanyNames.map((f, idx) => (
                <option key={idx} value={f}>
                  {f}
                </option>
              ))}
            </select>
            {isZooming && (
              <span
                style={{
                  marginLeft: "10px",
                  color: "#666",
                  fontSize: "0.85rem",
                }}
              >
                🔍 Zoom...
              </span>
            )}
          </div>
        </div>

        <div className="control-item">
          <button
            className="capture-button"
            onClick={() => captureMap("mapid")}
          >
            <Camera size={16} />
            <span>Capturer</span>
          </button>
        </div>

        <div className="control-item">
          <button
            className="capture-button"
            onClick={resetView}
            title="Vue initiale"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
            >
              <path
                d="M3 12C3 7.03 7.03 3 12 3C16.97 3 21 7.03 21 12C21 16.97 16.97 21 12 21C7.03 21 3 16.97 3 12Z"
                strokeWidth="2"
              />
              <path d="M12 7V12L15 15" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span>Vue initiale</span>
          </button>
        </div>

        <div className="control-item">
          <button
            className="capture-button"
            onClick={toggleFullscreen}
            title="Plein écran"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
            >
              <path
                d="M8 3H5C4.45 3 4 3.45 4 4V8M4 8V11M4 8H8M16 3H19C19.55 3 20 3.45 20 4V8M20 8V11M20 8H16M8 21H5C4.45 21 4 20.55 4 20V16M4 16V13M4 16H8M16 21H19C19.55 21 20 20.55 20 20V16M20 16V13M20 16H16"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            <span>Plein écran</span>
          </button>
        </div>

        <div className="control-item">
          <button
            className={`layer-toggle-button ${showLayerPanel ? "active" : ""}`}
            onClick={() => setShowLayerPanel(!showLayerPanel)}
            title="Gérer les couches"
          >
            <Layers size={16} />
            <span>Couches</span>
          </button>
        </div>
      </div>  

      {/* Panneau des couches */}
      {showLayerPanel && (
        <div className="layer-panel">
          <div className="layer-panel-header">
            <h3>
              <Layers size={18} /> Gestion des couches
            </h3>
            <button
              className="close-panel-btn"
              onClick={() => setShowLayerPanel(false)}
            >
              <X size={20} />
            </button>
          </div>

          <div className="layer-controls">
            {Object.entries({
              occupationSol: "PUDI",
              voirie: "Voirie",
              arrondissements: "Arrondissements",
              fokontany: "Fokontany",
              alimentation_eau: "Alimentation en eau",
              infrastructure_eau: "Ouvrages hydrauliques",
              reseau_electrique: "Réseau électrique",
              bus_taxi: "Station Taxi Bus",
              fianara_batiment: "Bâtiment",
            }).map(([key, name]) => (
              <div key={key} className="layer-control-item">
                <div
                  className="layer-header"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    width: "100%",
                  }}
                >
                  <button
                    className="visibility-btn"
                    onClick={() => toggleLayerVisibility(key)}
                    title={layerVisibility[key] ? "Masquer" : "Afficher"}
                  >
                    {layerVisibility[key] ? (
                      <Eye size={16} />
                    ) : (
                      <EyeOff size={16} />
                    )}
                  </button>
                  <span
                    className={`layer-name ${
                      !layerVisibility[key] ? "layer-disabled" : ""
                    }`}
                  >
                    {name}
                  </span>
                  {layerVisibility[key] && legendStates[key] && (
                    <LegendToggleButton
                      isVisible={legendStates[key][0]}
                      onClick={() =>
                        legendStates[key][1](!legendStates[key][0])
                      }
                    />
                  )}
                </div>

                <div className="opacity-slider-wrapper">
                  <span className="opacity-label">
                    {Math.round(layerOpacities[key] * 100)}%
                  </span>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.1"
                    value={layerOpacities[key]}
                    onChange={(e) =>
                      handleOpacityChange(key, parseFloat(e.target.value))
                    }
                    className="modern-slider"
                    disabled={!layerVisibility[key]}
                  />
                </div>

                {layerVisibility[key] &&
                  legendStates[key] &&
                  legendStates[key][0] &&
                  legendStates[key][2]}
              </div>
            ))}
          </div>

          <div className="layer-panel-footer">
            <button className="reset-btn" onClick={resetOpacities}>
              Réinitialiser les opacités
            </button>
          </div>
        </div>
      )}

      {/* Conteneur de la carte */}
      <div className="map-container">
        <div id="mapid" className="modern-map" />
        <MouseCoordinates mapRef={mapRef} />
        {/* Overlay de chargement */}
        {isLoading && (
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              background: "rgba(255,255,255,0.9)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 1000,
              fontSize: "1.2rem",
              color: "#333",
            }}
          >
            <div
              style={{
                width: "50px",
                height: "50px",
                border: "5px solid #f3f3f3",
                borderTop: "5px solid #269745",
                borderRadius: "50%",
                animation: "spin 1s linear infinite",
                marginBottom: "20px",
              }}
            ></div>
            <p>Chargement de la carte...</p>
          </div>
        )}

        {/* Toast capture */}
        {captureStatus && (
          <div
            style={{
              position: "fixed",
              top: "80px",
              right: "20px",
              padding: "12px 24px",
              borderRadius: "8px",
              color: "white",
              fontWeight: "500",
              zIndex: 1000,
              display: "flex",
              alignItems: "center",
              gap: "8px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
              animation:
                "slideIn 0.3s ease-out, fadeOut 0.5s ease-out 2.5s forwards",
              backgroundColor:
                captureStatus === "error" ? "#e74c3c" : "#27ae60",
            }}
          >
            {captureStatus === "success"
              ? "Capture réussie !"
              : "Erreur lors de la capture"}
          </div>
        )}
      </div>
    </div>
  );
}
