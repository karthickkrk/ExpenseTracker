import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

const BUDGET_KEY = "expense-tracker-budget";

interface ExpenseState {
  baseAmount: number;
}

const initialState: ExpenseState = {
  baseAmount: (() => {
    const stored = localStorage.getItem(BUDGET_KEY);
    return stored ? parseFloat(stored) : 0;
  })(),
};

const expenseSlice = createSlice({
  name: "expenses",
  initialState,
  reducers: {
    setBaseAmount(state, action: PayloadAction<number>) {
      state.baseAmount = action.payload;
      localStorage.setItem(BUDGET_KEY, String(action.payload));
    },
  },
});

export const { setBaseAmount } = expenseSlice.actions;
export default expenseSlice.reducer;
