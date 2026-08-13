import { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://localhost:8000"; 

export const useOrders = () => {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      setIsLoading(true);
      const response = await axios.get(`${API_URL}/orders`); 
      setOrders(response.data.data || []); 
    } catch (err) {
      console.error("Failed to fetch orders:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const createOrder = async (orderData) => {
    try {
      await axios.post(`${API_URL}/orders`, orderData);
      await fetchOrders(); 
      return { success: true };
    } catch (err) {
      console.error("Failed to place order:", err);
      return { success: false, error: err.response?.data?.detail || "Something went wrong" };
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return { orders, isLoading, fetchOrders, createOrder };
};