import L from "leaflet";

const GEOSERVER_URL = import.meta.env.VITE_GEOSERVER_URL;
const WORKSPACE = import.meta.env.VITE_WORKSPACE;

// Couches WMS séparées
export const occupationSol = L.tileLayer.wms(`${GEOSERVER_URL}/wms`, {
  layers: `${WORKSPACE}:fnr_occupation_sol`,
  format: "image/png",
  transparent: true,
});

export const voirie = L.tileLayer.wms(`${GEOSERVER_URL}/wms`, {
  layers: `${WORKSPACE}:fnr_reseau_routier_existant`,
  format: "image/png",
  transparent: true,
});

export const arrondissements = L.tileLayer.wms(`${GEOSERVER_URL}/wms`, {
  layers: `${WORKSPACE}:fianarantsoa_urb`,
  format: "image/png",
  transparent: true,
});

export const fokontany = L.tileLayer.wms(`${GEOSERVER_URL}/wms`, {
  layers: `${WORKSPACE}:fokontany`,
  format: "image/png",
  transparent: true,
});

export const alimentation_eau = L.tileLayer.wms(`${GEOSERVER_URL}/wms`, {
  layers: `${WORKSPACE}:fnr_reseau_alimentation_eau_existant`,
  format: "image/png",
  transparent: true,
});

export const infrastructure_eau = L.tileLayer.wms(`${GEOSERVER_URL}/wms`, {
  layers: `${WORKSPACE}:fnr_reseau_alimentation_eau_infrastructures`,
  format: "image/png",
  transparent: true,
});

export const reseau_electrique = L.tileLayer.wms(`${GEOSERVER_URL}/wms`, {
  layers: `${WORKSPACE}:fnr_reseau_elec_existant`,
  format: "image/png",
  transparent: true,
});

export const bus_taxi = L.tileLayer.wms(`${GEOSERVER_URL}/wms`, {
  layers: `${WORKSPACE}:tranport_point`,
  format: "image/png",
  transparent: true,
});

export const fianara_batiment = L.tileLayer.wms(`${GEOSERVER_URL}/wms`, {
  layers: `${WORKSPACE}:fianara_batiment`,
  format: "image/png",
  transparent: true,
});
