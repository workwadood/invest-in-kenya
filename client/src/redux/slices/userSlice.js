import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../../api/axios";

const storedUser = localStorage.getItem("userData");

const initialState = {
  user: storedUser ? JSON.parse(storedUser) : null,
  loading: false,
  error: null,
  auth: !!storedUser,
  message: null,
  isLoggedOut: false,
};

// 🧠 Signup Thunk
export const registerUser = createAsyncThunk(
  "user/register",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await API.post("/api/auth/register", formData);
      return {
        user: res.data.user,
        message: res.data.message || "",
      };
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Signup failed");
    }
  }
);

// 🔑 Login Thunk
export const loginUser = createAsyncThunk(
  "user/login",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await API.post("/api/auth/login", formData);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Login failed");
    }
  }
);

export const loginWithGoogle = createAsyncThunk(
  "user/google",
  async ({ token, redirectTo }, { rejectWithValue }) => {
    try {
      const res = await API.post("/api/auth/google/callback", { token });
      return { ...res.data, redirectTo };
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Google login failed"
      );
    }
  }
);

// 🚪 Logout Thunk
export const logoutUserThunk = createAsyncThunk(
  "user/logout",
  async (_, { rejectWithValue, dispatch }) => {
    try {
      // 1️⃣ Backend logout
      const res = await API.post(
        "/api/auth/logout",
        {},
        { withCredentials: true }
      );

      // 3️⃣ Clear Redux user state
      dispatch(clearUser());

      // 2️⃣ Clear localStorage
      localStorage.removeItem("token");
      localStorage.removeItem("userData");
      localStorage.removeItem("userRole");
      localStorage.removeItem("userEmail");

      return res.data; // success message
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Logout failed");
    }
  }
);

// 1️⃣ Send OTP to email
export const forgotPassword = createAsyncThunk(
  "user/forgotPassword",
  async (email, { rejectWithValue }) => {
    try {
      const res = await API.post("/api/auth/password/forgot", { email });
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Something went wrong"
      );
    }
  }
);

// 2️⃣ Verify OTP
export const verifyOtp = createAsyncThunk(
  "user/verifyOtp",
  async ({ email, otp }, { rejectWithValue }) => {
    try {
      const res = await API.post("/api/auth/verify/otp", { email, otp });
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Invalid OTP");
    }
  }
);

export const resetPassword = createAsyncThunk(
  "user/resetPassword",
  async ({ email, newPassword }, { rejectWithValue }) => {
    try {
      const res = await API.post("/api/auth/reset/password", {
        email,
        password: newPassword,
      });
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Password reset failed"
      );
    }
  }
);

export const fetchCurrentUser = createAsyncThunk(
  "user/fetchCurrent",
  async (_, { rejectWithValue }) => {
    try {
      const res = await API.get("/api/auth/me");
      return res.data.user;
    } catch (err) {
      if (err.response?.status === 401) {
        return rejectWithValue("Not authenticated");
      }
      return rejectWithValue(
        err.response?.data?.message || "Failed to fetch user"
      );
    }
  }
);

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
      state.auth = true;
    },
    clearUser: (state) => {
      state.user = null;
      state.auth = false;
      state.isLoggedOut = true;
      localStorage.removeItem("accessToken");
      localStorage.removeItem("userRole");
      localStorage.removeItem("userEmail");
      localStorage.removeItem("userData");
    },
  },
  extraReducers: (builder) => {
    builder
      // REGISTER
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.message = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.auth = false;
        state.user = null;
        state.message = action.payload.message || "Registration successful!";
        state.error = null;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // LOGIN
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.auth = true;
        state.error = null;
        state.isLoggedOut = false;

        localStorage.setItem("token", action.payload.token);
        localStorage.setItem("userData", JSON.stringify(action.payload.user));
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // GOOGLE LOGIN
      .addCase(loginWithGoogle.pending, (state) => {
        state.loading = true;
        state.isLoggedOut = false;
      })
      .addCase(loginWithGoogle.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.auth = true;
        state.error = null;
        state.isLoggedOut = false; 

        localStorage.setItem("userData", JSON.stringify(action.payload.user));
        localStorage.setItem("token", action.payload.token);
      })
      .addCase(loginWithGoogle.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // LOGOUT
      .addCase(logoutUserThunk.fulfilled, (state) => {
        state.user = null;
        state.auth = false;
        state.loading = false;
        state.error = null;
      })
      .addCase(logoutUserThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // FETCH CURRENT USER
      .addCase(fetchCurrentUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.auth = true;
      })
      .addCase(fetchCurrentUser.rejected, (state) => {
        state.user = null;
        state.auth = false;
      });
  },
});

export const { setUser, clearUser } = userSlice.actions;
export default userSlice.reducer;
