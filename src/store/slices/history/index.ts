import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { History } from "lucide-react";

export interface History {
  id: string;
  sender: string;
  message: string;
}

const initialState: History[] = [];

const historySlice = createSlice({
  name: "history",
  initialState,
  reducers: {
    addHistory: (
      state,
      action: PayloadAction<{ sender: string; message: string }>
    ) => {
      const newHistory: History = {
        id: Date.now().toString(),
        sender: action.payload.sender,
        message: action.payload.message,
      };

      state.push(newHistory);
    },
  },
});

export const { addHistory } = historySlice.actions;
export default historySlice.reducer;
