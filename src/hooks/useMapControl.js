// src/hooks/useMapControls.js
import { useState } from "react";

export const useMapControls = (mapRef) => {
  const [isZooming, setIsZooming] = useState(false);

  const resetView = () => {
    mapRef.current?.setView([-21.453611, 47.085833], 13);
  };

  const toggleFullscreen = () => {
    const elem = document.getElementById("mapid");
    if (!document.fullscreenElement) {
      elem.requestFullscreen().catch((err) =>
        console.error(`Erreur plein écran: ${err.message}`)
      );
    } else {
      document.exitFullscreen();
    }
  };

  return { isZooming, setIsZooming, resetView, toggleFullscreen };
};