import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { DEFAULT_COUNTRY, type CountryCode } from "@/lib/countries";

export interface AppState {
  isInitialized: boolean;
  theme: "light" | "dark";
  country: CountryCode;
  /** A customer is signed in (the session cookie is set): free-trial links open the account (useSession). */
  signedIn: boolean;
}

const initialState: AppState = {
  isInitialized: true,
  theme: "light",
  country: DEFAULT_COUNTRY,
  signedIn: false,
};

export const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    setTheme: (state, action: PayloadAction<"light" | "dark">) => {
      state.theme = action.payload;
    },
    setCountry: (state, action: PayloadAction<CountryCode>) => {
      state.country = action.payload;
    },
    setSignedIn: (state, action: PayloadAction<boolean>) => {
      state.signedIn = action.payload;
    },
  },
});

export const { setTheme, setCountry, setSignedIn } = appSlice.actions;
export default appSlice.reducer;
