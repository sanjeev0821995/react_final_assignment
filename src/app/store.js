import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import weatherReducer from "../features/weather/weatherSlice";
import locationReducer from "../features/locations/locationSlice";
import settingsReducer from "../features/settings/settingsSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    weather: weatherReducer,
    locations: locationReducer,
    settings: settingsReducer,
  },
});
