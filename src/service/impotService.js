import apiClient from "./api";

export const fetchImpotAtPoint = async (lng, lat) => {
  const res = await apiClient.get(`/servicecarto/impot?x=${lng}&y=${lat}`);
  return res.data;
}