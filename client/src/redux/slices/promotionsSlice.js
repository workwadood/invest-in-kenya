// src/redux/slices/promotionsSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API = "http://localhost:5000/api/business";

// ✅ Fetch all promotions for a specific user
export const fetchPromotionsByUser = createAsyncThunk(
  "promotions/fetchByUser",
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

// ✅ Add a new promotion
export const addPromotion = createAsyncThunk(
  "promotions/add",
  async ({ promoData, userId }, { rejectWithValue }) => {
    try {
      const formData = new FormData();
      Object.entries(promoData).forEach(([key, value]) => {
        if (value !== undefined && value !== null)
          formData.append(key, value);
      });
      formData.append("author", userId);

      const res = await axios.post(`${API}`, formData, {
        withCredentials: true,
      });
      return res.data.promotion;
    } catch (err) {
      return rejectWithValue(err.response?.data || "Failed to add promotion");
    }
  }
);

// ✅ Admin: Fetch all promotions
export const fetchAllPromotions = createAsyncThunk(
  "adminPromotions/fetchAll",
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

// ✅ Admin: Approve or Reject
export const updatePromotionStatus = createAsyncThunk(
  "adminPromotions/updateStatus",
  async ({ id, action }, { rejectWithValue }) => {
    try {
      const endpoint =
        action === "Approved" ? `${API}/publish/${id}` : `${API}/reject/${id}`;
      await axios.put(endpoint, {}, { withCredentials: true });
      return { id, status: action.toLowerCase() };
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to update promotion status"
      );
    }
  }
);

// ✅ Fetch public promotions
export const fetchPublicPromotions = createAsyncThunk(
  "promotions/fetchPublic",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get(`${API}/public`);
      return res.data;
    } catch (err) {
      return rejectWithValue("Failed to fetch public promotions");
    }
  }
);

// ✅ Main unified slice
const promotionsSlice = createSlice({
  name: "promotions",
  initialState: {
    list: [],
    publicPromotions: [],
    adminPromotions: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // 🔹 Fetch by user
      .addCase(fetchPromotionsByUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchPromotionsByUser.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchPromotionsByUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // 🔹 Add promotion
      .addCase(addPromotion.fulfilled, (state, action) => {
        state.list.unshift(action.payload);
      })

      // 🔹 Public promotions
      .addCase(fetchPublicPromotions.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchPublicPromotions.fulfilled, (state, action) => {
        state.loading = false;
        state.publicPromotions = action.payload;
      })
      .addCase(fetchPublicPromotions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // 🔹 Admin promotions
      .addCase(fetchAllPromotions.fulfilled, (state, action) => {
        state.adminPromotions = action.payload;
      })
      .addCase(updatePromotionStatus.fulfilled, (state, action) => {
        const { id, status } = action.payload;
        const promo = state.adminPromotions.find((p) => p._id === id);
        if (promo) promo.status = status;
      });
  },
});

export default promotionsSlice.reducer;
