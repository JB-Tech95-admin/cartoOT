// src/hooks/useFokontany.js
import { useState, useEffect } from "react";
import { fetchFokontanyNames } from "../service/wfsService";

export const useFokontany = () => {
  const [fokontanyNames, setFokontanyNames] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    fetchFokontanyNames()
      .then(setFokontanyNames)
      .finally(() => setIsLoading(false));
  }, []);

  return { fokontanyNames, isLoading };
};