import { useState, useEffect } from "react";
import axios from "axios";

export const useCustomers = () => {
  const [customers, setCustomers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Helper to grab the token from storage
  const getAuthHeader = () => {
    const token = localStorage.getItem("token"); // Adjust if your app stores tokens differently
    return token ? { Authorization: `Bearer ${token}` } : {};
  };

  const fetchCustomers = async () => {
    setIsLoading(true);
    try {
      const response = await axios.get("http://localhost:8000/customers", {
        headers: getAuthHeader()
      });
      setCustomers(response.data.data || []);
    } catch (error) {
      console.error("Error fetching customers:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const addCustomer = async (customerData) => {
    try {
      await axios.post("http://localhost:8000/customers", customerData, {
        headers: getAuthHeader()
      });
      await fetchCustomers();
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const deleteCustomer = async (id) => {
    try {
      await axios.delete(`http://localhost:8000/customers/${id}`, {
        headers: getAuthHeader()
      });
      await fetchCustomers();
    } catch (error) {
      console.error("Error deleting customer:", error);
    }
  };

  return { customers, isLoading, addCustomer, deleteCustomer };
};