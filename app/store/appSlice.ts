import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { DEFAULT_COUNTRY, type CountryCode } from "@/lib/countries";

export interface AppState {
  country: CountryCode;
  signedIn: boolean;
}

const initialState: AppState = {
  country: DEFAULT_COUNTRY,
  signedIn: false,
};

const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    setCountry: (state, action: PayloadAction<CountryCode>) => {
      state.country = action.payload;
    },
    setSignedIn: (state, action: PayloadAction<boolean>) => {
      state.signedIn = action.payload;
    },
  },
});

export const { setCountry, setSignedIn } = appSlice.actions;
export default appSlice.reducer;
