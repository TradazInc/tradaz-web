import { BetterFetchError } from "@better-fetch/fetch";

/** Signed out, or signed in without being a member of this store. Signing in on the store joins it. */
export const needsStoreSignin = (e: unknown) =>
  e instanceof BetterFetchError &&
  (e.status === 401 ||
    // Other 403s are missing permissions, which signing in again wouldn't change
    (e.status === 403 && String(e.error).includes("Not a member of business")));
