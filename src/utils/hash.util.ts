import bcrypt from "bcrypt";

const SALT_ROUNDS = 12;

export const hashPassword = async (pw: string): Promise<string> => {
  return bcrypt.hash(pw, SALT_ROUNDS);
};

export const verifyHash = async (
  pwFromDb: string,
  pwFromPayload: string,
): Promise<boolean> => {
  return bcrypt.compare(pwFromPayload, pwFromDb);
};