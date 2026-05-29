import { REDIRECT } from "./Actions";

export const redirect = link => {
    return { type: REDIRECT, payload: link };
  };