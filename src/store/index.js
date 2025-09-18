import { configureStore } from "@reduxjs/toolkit";
import TheaterMovie from "./TheaterMovie";
export const store = configureStore({
  reducer: {
    // Chứa các reducercon
    // key: value
    TheaterMovie,
  },
});
