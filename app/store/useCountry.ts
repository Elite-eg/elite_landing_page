"use client";

import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setCookie } from "cookies-next/client";
import { COUNTRY_COOKIE, countryByCode, type CountryCode } from "@/lib/countries";
import type { AppDispatch, RootState } from "./index";
import { setCountry } from "./appSlice";
import { PREFERENCE_COOKIE_MAX_AGE } from "@/lib/constants";


/**
 * The visitor's country (its full entry in lib/countries.ts) and a setter that also saves it in the country cookie.
 *
 * @example const { country } = useCountry(); // country.currency, country.dialCode, country.paymentMethods
 */
export function useCountry() {
  const code = useSelector((state: RootState) => state.app.country);
  const dispatch = useDispatch<AppDispatch>();

  const changeCountry = useCallback(
    (next: CountryCode) => {
      setCookie(COUNTRY_COOKIE, next, { maxAge: PREFERENCE_COOKIE_MAX_AGE, path: "/" });
      dispatch(setCountry(next));
    },
    [dispatch]
  );

  return { country: countryByCode(code), changeCountry };
}
