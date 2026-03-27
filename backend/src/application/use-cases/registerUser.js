import { ValidationError, AuthError } from '../../shared/errors.js';

export const buildRegisterUser = ({ userRepository, passwordService, tokenService, registerSchema }) => {
  return async (input) => {
    const parsed = registerSchema.safeParse(input);
    if (!parsed.success) {
      throw new ValidationError(parsed.error.errors[0].message);
    }

    const exists = await userRepository.findByEmail(parsed.data.email.toLowerCase());
    if (exists) {
      throw new AuthError('El correo ya está registrado');
    }

    const passwordHash = await passwordService.hash(parsed.data.password);
    const user = await userRepository.create({
      email: parsed.data.email.toLowerCase(),
      passwordHash
    });

    const accessToken = tokenService.signAccessToken({ sub: user.id, email: user.email });
    return { user: { id: user.id, email: user.email }, accessToken };
  };
};
