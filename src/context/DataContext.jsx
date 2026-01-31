import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";

export const DataContext = createContext(null);

export const DataProvider = ({ children }) => {
  // ✅ Always start with empty array
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch products (CORS-safe API)
  const fetchAllProducts = async () => {
    try {
      setLoading(true);

      const res = await axios.get(
        "https://fakestoreapi.com/products?limit=20"
      );

      setData(res.data); // fakestoreapi.com gives array directly
    } catch (error) {
      console.log("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Fetch automatically on app load
  useEffect(() => {
    fetchAllProducts();
  }, []);

  // ✅ Get unique categories safely
  const getUniqueCategory = (items, property) => {
    if (!items.length) return ["All"];
    const values = items.map((item) => item[property]);
    return ["All", ...new Set(values)];
  };

  const categoryOnlyData = getUniqueCategory(data, "category");

  return (
    <DataContext.Provider
      value={{
        data,
        loading,
        fetchAllProducts,
        categoryOnlyData,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

// ✅ Custom hook
export const getData = () => useContext(DataContext);
