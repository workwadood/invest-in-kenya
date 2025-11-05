import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
const API_URL = import.meta.env.VITE_API_URL;


const API = `${API_URL}/api/news`;

export const createNews = createAsyncThunk(
  "News/create",
  async ({ newsData, userId }, { rejectWithValue }) => {
    try {
      const formData = new FormData();
      Object.entries(newsData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) formData.append(key, value);
      });
      formData.append("author", userId);

      const res = await axios.post(`${API}/`, formData, {
        withCredentials: true,
      });
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || "Failed to create news");
    }
  }
);

export const fetchNewsByUser = createAsyncThunk(
  "News/fetchByUser",
  async (userId, { rejectWithValue }) => {
    try {
      const res = await axios.get(`${API}/user/${userId}`, {
        withCredentials: true,
      });
      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data || "Failed to fetch promotions"
      );
    }
  }
);

export const fetchAllNews = createAsyncThunk(
  "News/fetchAllNews",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get(`${API}/all`, { withCredentials: true });
      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to fetch promotions"
      );
    }
  }
);

const newsSlice = createSlice({
  name: "news",
  initialState: {
    list: [],
    allNews: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createNews.pending, (state) => {
        state.loading = true;
      })
      .addCase(createNews.fulfilled, (state, action) => {
        state.loading = false;
        state.list.unshift(action.payload); // 🔹 instant update
      })
      .addCase(createNews.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(fetchNewsByUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchNewsByUser.fulfilled, (state, action) => {
        console.log("Fetching user news...");
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchNewsByUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // 🔹 Admin promotions
      // ✅ FIX THIS PART in newsSlice.js
      .addCase(fetchAllNews.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllNews.fulfilled, (state, action) => {
        state.loading = false;
        state.allNews = action.payload; // ✅ Use same key as component
      })
      .addCase(fetchAllNews.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default newsSlice.reducer;
