// src/hooks/useMapLayers.js
import { useState, useEffect, useRef } from "react";

export const useMapLayers = (mapRef) => {
  const [layerOpacities, setLayerOpacities] = useState({
    occupationSol: 0.8,
    voirie: 0.8,
    arrondissements: 0.6,
    fokontany: 0.7,
    alimentation_eau: 0.7,
    infrastructure_eau: 0.8,
    reseau_electrique: 0.7,
    bus_taxi: 0.8,
    fianara_batiment: 0.8
  });

  const [layerVisibility, setLayerVisibility] = useState({
    occupationSol: true,
    voirie: true,
    arrondissements: true,
    fokontany: true,
    alimentation_eau: true,
    infrastructure_eau: true,
    reseau_electrique: true,
    bus_taxi: true,
    fianara_batiment: true
  });

  const layersRef = useRef({});

  // Synchronisation visibilité/opacité — déclenché quand la carte est prête
  useEffect(() => {
    if (!mapRef.current) return;

    Object.entries(layersRef.current).forEach(([key, layer]) => {
      if (!layer) return;

      const isVisible = layerVisibility[key];
      const isOnMap = mapRef.current.hasLayer(layer);

      if (isVisible && !isOnMap) {
        mapRef.current.addLayer(layer);
        layer.setOpacity(layerOpacities[key]);
      } else if (!isVisible && isOnMap) {
        mapRef.current.removeLayer(layer);
      } else if (isVisible && isOnMap) {
        layer.setOpacity(layerOpacities[key]);
      }
    });
  }, [layerOpacities, layerVisibility, mapRef.current]);

  const handleOpacityChange = (layerName, opacity) => {
    setLayerOpacities((prev) => ({ ...prev, [layerName]: opacity }));
  };

  const toggleLayerVisibility = (layerName) => {
    setLayerVisibility((prev) => ({ ...prev, [layerName]: !prev[layerName] }));
  };

  const resetOpacities = () => {
    setLayerOpacities({
      occupationSol: 0.8,
      voirie: 0.8,
      arrondissements: 0.6,
      fokontany: 0.7,
      alimentation_eau: 0.7,
      infrastructure_eau: 0.8,
      reseau_electrique: 0.7,
      bus_taxi: 0.8,
      fianara_batiment: 0.8
    });
  };

  return {
    layerOpacities,
    layerVisibility,
    layersRef,
    handleOpacityChange,
    toggleLayerVisibility,
    resetOpacities
  };
};