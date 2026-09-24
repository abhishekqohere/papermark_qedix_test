import jwt from "jsonwebtoken";

export function qedixStoreJwtInLocalStorage(
  payload: object,
  secret: string,
) {
  const token = jwt.sign(payload, secret);

  localStorage.setItem("token", token);
}