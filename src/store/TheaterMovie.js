import { act } from "react";
import data from "../Movie/data.json";
import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  listSeat: data,
  detailSea: [],
  total: 0,
};
const TheaterMovie = createSlice({
  name: "TheaterMovie",
  initialState,
  reducers: {
    setDetailSea: (state, action) => {
      const sea = action.payload;
      const index = state.detailSea.findIndex(
        (numChair) => numChair.soGhe === sea.soGhe
      );
      if (index !== -1) {
        state.detailSea.splice(index, 1);
      } else {
        state.detailSea.push(sea);
      }
      state.total = state.detailSea.reduce((sum, sea) => {
        return (sum += sea.gia);
      }, 0);
    },
    removeSea: (state, action) => {
      const sea = action.payload;
      const index = state.detailSea.findIndex(
        (item) => item.soGhe === sea.soGhe
      );
      if (index !== -1) {
        state.detailSea.splice(index, 1);
      }
      state.total = state.detailSea.reduce((sum, sea) => {
        return (sum += sea.gia);
      }, 0);
    },
    bookSeas: (state, action) => {
      state.detailSea = [];
      state.total = state.detailSea.reduce((sum, sea) => (sum += sea), 0);
    },
  },
});
export default TheaterMovie.reducer;
export const { setDetailSea, removeSea, bookSeas } = TheaterMovie.actions;
