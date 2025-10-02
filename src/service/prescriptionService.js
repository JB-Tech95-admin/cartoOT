// src/services/prescriptionService.js
import apiClient from "./api";

export const fetchPrescriptionAtPoint = async (lng, lat) => {
  const res = await apiClient.get(`/servicecarto/prescription?x=${lng}&y=${lat}`);
  return res.data;
};