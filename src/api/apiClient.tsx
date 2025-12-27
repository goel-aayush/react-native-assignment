// src/api/apiClient.tsx
import axios from "axios";

const apiClient = axios.create({
  baseURL: "https://dummyjson.com",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

//  Fetches the list of all categories

export const fetchCategoriesApi = async () => {
  const response = await apiClient.get("/products/categories");
  return response.data;
};

export const fetchProductsApi = async (
  limit: number,
  skip: number,
  category?: string | null
) => {
  const url = category ? `/products/category/${category}` : "/products";

  const response = await apiClient.get(url, {
    params: {
      limit,
      skip,
    },
  });
  return response.data;
};
