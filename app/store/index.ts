import { configureStore } from "@reduxjs/toolkit";
import type { CountryCode } from "@/lib/countries";
import appReducer from "./appSlice";

/** One store per request on the server and per page load in the browser, so visitors never share state. */
export const makeStore = (country: CountryCode, signedIn: boolean) =>
  configureStore({
    reducer: { app: appReducer },
    preloadedState: { app: { country, signedIn } },
  });

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
