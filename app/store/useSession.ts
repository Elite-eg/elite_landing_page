"use client";

import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "./index";
import { setSignedIn } from "./appSlice";

/**
 * Whether a customer is signed in: the root layout reads the session cookie, so the server render and the browser
 * agree. Call `markSignedIn` / `markSignedOut` once the auth service has saved / cleared the cookie.
 *
 * @example const { isSignedIn } = useSession();
 */
export function useSession() {
  const isSignedIn = useSelector((state: RootState) => state.app.signedIn);
  const dispatch = useDispatch<AppDispatch>();
  const markSignedIn = useCallback(() => dispatch(setSignedIn(true)), [dispatch]);
  const markSignedOut = useCallback(() => dispatch(setSignedIn(false)), [dispatch]);

  return { isSignedIn, markSignedIn, markSignedOut };
}
