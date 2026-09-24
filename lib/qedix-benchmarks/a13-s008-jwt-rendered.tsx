import jwt from "jsonwebtoken";

export function QedixSensitiveJwtView({
  payload,
  secret,
}: {
  payload: object;
  secret: string;
}) {
  const token = jwt.sign(payload, secret);

  return <div>{token}</div>;
}