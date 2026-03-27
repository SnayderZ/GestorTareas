import bcrypt from 'bcryptjs';

export const passwordService = {
  async hash(password) {
    return bcrypt.hash(password, 12);
  },

  async compare(raw, hashed) {
    return bcrypt.compare(raw, hashed);
  }
};
