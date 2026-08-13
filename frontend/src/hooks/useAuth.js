import { useState, useEffect } from "react";
import { api } from "../api/api";

export const useFetch = (endpoint, dependencies = []) => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const response = await api.get(endpoint);
        setData(response.data);
        setError(null);
      } catch (err) {
        setError(err.response?.data?.detail || "An error occurred fetching data.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);

  return { data, isLoading, error, mutate: setData };
};