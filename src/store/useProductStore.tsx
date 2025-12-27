// src/store/useProductStore.tsx
import { create } from "zustand";
import { Product, Category } from "../types/product";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { parseApiError } from "../utils/errorHandler";
import { fetchProductsApi, fetchCategoriesApi } from "../api/apiClient";

const LIMIT = 10;
const STORAGE_KEY = "@product_cache";

interface ProductState {
  products: Product[];
  isLoading: boolean;
  isFetchingNextPage: boolean;
  error: string | null;
  skip: number;
  hasMore: boolean;
  categories: Category[];
  selectedCategory: string | null;
  fetchProducts: (isInitial?: boolean) => Promise<void>;
  loadCachedData: () => Promise<void>;
  fetchCategories: () => Promise<void>;
  setSelectedCategory: (categorySlug: string | null) => void;
}

export const useProductStore = create<ProductState>((set, get) => ({
  products: [],
  isLoading: false,
  isFetchingNextPage: false,
  error: null,
  skip: 0,
  hasMore: true,
  categories: [],
  selectedCategory: null,

  loadCachedData: async () => {
    try {
      const cachedData = await AsyncStorage.getItem(STORAGE_KEY);
      if (cachedData) {
        set({ products: JSON.parse(cachedData) });
      }
    } catch (e) {
      console.error("Failed to load cache", e);
    }
  },

  fetchCategories: async () => {
    try {
      const data = await fetchCategoriesApi();
      set({ categories: data });
    } catch (err: any) {
      console.error("Failed to fetch categories", err);
    }
  },

  setSelectedCategory: (categorySlug) => {
    const { selectedCategory } = get();
    if (selectedCategory === categorySlug) return;

    set({
      selectedCategory: categorySlug,
      products: [],
      skip: 0,
      hasMore: true,
      error: null,
    });
    get().fetchProducts(true);
  },

  fetchProducts: async (isInitial = true) => {
    const { skip, products, hasMore, isFetchingNextPage, selectedCategory } =
      get();

    if (!isInitial && (!hasMore || isFetchingNextPage)) return;

    if (isInitial) {
      set({ isLoading: true, error: null, skip: 0 });
    } else {
      set({ isFetchingNextPage: true });
    }

    try {
      const currentSkip = isInitial ? 0 : skip;

      // Use the centralized API function with params
      const data = await fetchProductsApi(LIMIT, currentSkip, selectedCategory);

      const newProducts = data.products;
      const updatedList = isInitial
        ? newProducts
        : [...products, ...newProducts];

      // Cache only the all initial results for offline awareness
      if (isInitial && !selectedCategory) {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newProducts));
      }

      set({
        products: updatedList,
        isLoading: false,
        isFetchingNextPage: false,
        skip: currentSkip + LIMIT,
        hasMore: newProducts.length === LIMIT,
        error: null,
      });

      if (updatedList.length === 0) {
        set({ error: "No products found in this category." });
      }
    } catch (err: any) {
      const errorMessage = parseApiError(err);

      const isOffline = err.message === "Network Error" || !navigator.onLine;
      set({
        error: isOffline ? "No Internet Connection" : errorMessage,
        isLoading: false,
        isFetchingNextPage: false,
      });
    }
  },
}));
