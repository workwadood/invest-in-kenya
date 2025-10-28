import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./slices/userSlice";
import promotionsReducer from "./slices/promotionsSlice";

export const store = configureStore({
  reducer: {
    user: userReducer,
    promotions: promotionsReducer,
  },
});
