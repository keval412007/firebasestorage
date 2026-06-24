import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  records: [],
  activeRecord: null,
};

const registrySlice = createSlice({
  name: "registry",
  initialState,

  reducers: {
    setRecords: (state, action) => {
      state.records = action.payload;
    },

    addRecord: (state, action) => {
      state.records.push(action.payload);
    },

    removeRecord: (state, action) => {
      state.records = state.records.filter((rec) => rec.id !== action.payload);
    },

    updateRecord: (state, action) => {
      const updated = action.payload;
      state.records = state.records.map((rec) => {
        if (rec.id === updated.id) {
          return updated;
        }
        return rec;
      });
    },

    setActiveRecord: (state, action) => {
      state.activeRecord = action.payload;
    },

    clearActiveRecord: (state) => {
      state.activeRecord = null;
    },
  },
});

export const {
  setRecords,
  addRecord,
  removeRecord,
  updateRecord,
  setActiveRecord,
  clearActiveRecord,
} = registrySlice.actions;

export default registrySlice.reducer;
