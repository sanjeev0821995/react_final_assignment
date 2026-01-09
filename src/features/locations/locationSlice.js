import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  favorites: JSON.parse(localStorage.getItem("favorites")) || [],
};

const locationSlice = createSlice({
  name: "locations",
  initialState,
  reducers: {
    addLocation: (state, action) => {
      state.favorites.push(action.payload);
      localStorage.setItem("favorites", JSON.stringify(state.favorites));
    },
    removeLocation: (state, action) => {
      state.favorites = state.favorites.filter(
        (city) => city !== action.payload
      );
      localStorage.setItem("favorites", JSON.stringify(state.favorites));
    },
    reorderLocations: (state, action) => {
      state.favorites = action.payload;
      localStorage.setItem("favorites", JSON.stringify(state.favorites));
    },
  },
});

export const { addLocation, removeLocation, reorderLocations } =
  locationSlice.actions;

export default locationSlice.reducer;
