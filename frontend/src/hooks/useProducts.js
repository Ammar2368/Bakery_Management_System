import { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://localhost:8000"; 

export const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProducts = async () => {
    try {
      setIsLoading(true);
      const response = await axios.get(`${API_URL}/products`); 
      setProducts(response.data.data || []); 
      setError(null);
    } catch (err) {
      console.error("Failed to fetch products:", err);
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const addProduct = async (productData) => {
    try {
      await axios.post(`${API_URL}/products`, productData);
      await fetchProducts(); 
      return { success: true };
    } catch (err) {
      console.error("Failed to save product:", err);
      return { success: false, error: err.response?.data?.detail || "Something went wrong" };
    }
  };

  // 🔥 NEW: The Update Function
  const updateProduct = async (id, productData) => {
    try {
      await axios.put(`${API_URL}/products/${id}`, productData);
      await fetchProducts(); 
      return { success: true };
    } catch (err) {
      console.error("Failed to update product:", err);
      return { success: false, error: err.response?.data?.detail || "Something went wrong" };
    }
  };

  const deleteProduct = async (id) => {
    try {
      await axios.delete(`${API_URL}/products/${id}`);
      await fetchProducts(); 
      return { success: true };
    } catch (err) {
      console.error("Failed to delete product:", err);
      return { success: false, error: "Could not delete item" };
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return { products, isLoading, error, fetchProducts, addProduct, updateProduct, deleteProduct };
};