import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./slices/userSlice";
import promotionsReducer from "./slices/promotionsSlice";
import newsReducer from "./slices/newsSlice";

export const store = configureStore({
  reducer: {
    user: userReducer,
    promotions: promotionsReducer,
    news: newsReducer,
  },
});
