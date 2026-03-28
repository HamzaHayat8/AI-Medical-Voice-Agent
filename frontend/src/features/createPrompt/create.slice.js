import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  prompt: null,
};

const createPromptSlice = createSlice({
  name: "createPrompt",
  initialState,
  reducers: {
    setPromptes: (state, action) => {
      state.prompt = action.payload;
    },
  },
});

export const { setPromptes } = createPromptSlice.actions;
export default createPromptSlice.reducer;
