// src/hooks/useAreaMeasurement.js
import { useState, useRef, useEffect } from "react";
import L from "leaflet";
import { calculateGeodesicArea } from "../utils/geometryUtils";

export const useAreaMeasurement = (mapRef) => {
  const [isMeasuring, setIsMeasuring] = useState(false);
  const [areaResult, setAreaResult] = useState(null);
  const latlngsRef = useRef([]);
  const tempLayerRef = useRef(null);
  const finalPolygonRef = useRef(null);

  // Nettoyer tous les calques de mesure
  const clearAll = () => {
    if (tempLayerRef.current) {
      mapRef.current?.removeLayer(tempLayerRef.current);
      tempLayerRef.current = null;
    }
    if (finalPolygonRef.current) {
      mapRef.current?.removeLayer(finalPolygonRef.current);
      finalPolygonRef.current = null;
    }
    latlngsRef.current = [];
    setAreaResult(null);
    setIsMeasuring(false);
  };

  // Met à jour le calque temporaire (polyline + polygone en cours)
  const updateTempLayer = () => {
    const map = mapRef.current;
    if (!map) return;

    const latlngs = latlngsRef.current;

    // Supprimer l’ancien calque temporaire
    if (tempLayerRef.current) {
      map.removeLayer(tempLayerRef.current);
      tempLayerRef.current = null;
    }

    if (latlngs.length === 0) return;

    if (latlngs.length === 1) {
      // Un seul point → cercle
      tempLayerRef.current = L.circleMarker(latlngs[0], {
        radius: 5,
        color: "#1976d2",
        fillColor: "#1976d2",
        fillOpacity: 1,
        weight: 2,
        interactive: false
      }).addTo(map);
    } else {
      // Ligne
      const polyline = L.polyline(latlngs, {
        color: "#1976d2",
        weight: 2,
        dashArray: "6,6",
        interactive: false
      });

      let layerGroup = polyline;

      if (latlngs.length >= 3) {
        // Polygone partiel (non fermé visuellement, mais calculable)
        const polygon = L.polygon(latlngs, {
          color: "#1976d2",
          fillColor: "#1976d2",
          fillOpacity: 0.15,
          weight: 2,
          interactive: false
        });
        layerGroup = L.layerGroup([polyline, polygon]);
      }

      tempLayerRef.current = layerGroup.addTo(map);
    }
  };

  // Démarrer la mesure
  const startMeasurement = () => {
    if (!mapRef.current) return;
    clearAll();
    setIsMeasuring(true);
  };

  // Gestion des clics — déplacée dans un effet pour éviter les fuites
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !isMeasuring) return;

    const onClick = (e) => {
      latlngsRef.current.push(e.latlng);
      updateTempLayer();
    };

    const onDoubleClick = (e) => {
      if (latlngsRef.current.length < 3) return;

      // Désactiver la mesure
      setIsMeasuring(false);

      // Calculer la surface
      const area = calculateGeodesicArea(latlngsRef.current);
      const areaHa = area / 10000;

      setAreaResult({
        squareMeters: area.toFixed(2),
        hectares: areaHa.toFixed(4)
      });

      // Supprimer le calque temporaire
      if (tempLayerRef.current) {
        map.removeLayer(tempLayerRef.current);
        tempLayerRef.current = null;
      }

      // Ajouter le polygone final
      finalPolygonRef.current = L.polygon(latlngsRef.current, {
        color: "#d32f2f",
        fillColor: "#d32f2f",
        fillOpacity: 0.3,
        weight: 2
      }).addTo(map);

      // Popup
      const popupContent = `
        <div style="padding:8px; font-family:Arial,sans-serif; font-size:14px;">
          <strong>Surface mesurée</strong><br/>
          ${area.toFixed(2)} m²<br/>
          ${areaHa.toFixed(4)} ha
        </div>
      `;
      finalPolygonRef.current.bindPopup(popupContent).openPopup();

      // Nettoyer les points
      latlngsRef.current = [];
    };

    map.on("click", onClick);
    map.on("dblclick", onDoubleClick);

    return () => {
      map.off("click", onClick);
      map.off("dblclick", onDoubleClick);
    };
  }, [isMeasuring, mapRef.current]);

  return {
    isMeasuring,
    areaResult,
    startMeasurement,
    clearMeasurement: clearAll
  };
};