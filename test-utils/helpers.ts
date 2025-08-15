import bcrypt from 'bcrypt';

export const hashPassword = async (password: string): Promise<string> => {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
};

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[\w-.]+@[\w-]+\.[a-z]{2,4}$/i;
  return emailRegex.test(email);
};