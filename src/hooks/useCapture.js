// src/hooks/useMapCapture.js
import { useState } from "react";

export const useMapCapture = () => {
  const [captureStatus, setCaptureStatus] = useState(null);

  const captureMap = async (mapElementId) => {
    try {
      const html2canvas = (await import("html2canvas")).default;
      const mapElement = document.getElementById(mapElementId);

      const elementsToHide = [
        ".leaflet-control-container",
        ".leaflet-popup",
        ".leaflet-marker-icon",
      ];
      elementsToHide.forEach((selector) => {
        document.querySelectorAll(selector).forEach((el) => (el.style.display = "none"));
      });

      const canvas = await html2canvas(mapElement, {
        useCORS: true,
        allowTaint: true,
        scale: 2,
        width: mapElement.offsetWidth,
        height: mapElement.offsetHeight,
        ignoreElements: (element) =>
          elementsToHide.some((sel) => element.matches(sel)),
      });

      elementsToHide.forEach((selector) => {
        document.querySelectorAll(selector).forEach((el) => (el.style.display = ""));
      });

      const link = document.createElement("a");
      link.download = `carte-urbanisme-${new Date().toISOString().slice(0, 10)}.png`;
      link.href = canvas.toDataURL("image/png");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setCaptureStatus("success");
    } catch (error) {
      console.error("Erreur lors de la capture:", error);
      setCaptureStatus("error");
    } finally {
      setTimeout(() => setCaptureStatus(null), 3000);
    }
  };

  return { captureStatus, captureMap };
};