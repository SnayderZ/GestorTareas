import { AuthError, ValidationError } from '../../shared/errors.js';

export const buildLoginUser = ({ userRepository, passwordService, tokenService, loginSchema }) => {
  return async (input) => {
    const parsed = loginSchema.safeParse(input);
    if (!parsed.success) {
      throw new ValidationError('Credenciales inválidas');
    }

    const user = await userRepository.findByEmail(parsed.data.email.toLowerCase());
    if (!user) throw new AuthError('Credenciales inválidas');

    const ok = await passwordService.compare(parsed.data.password, user.passwordHash);
    if (!ok) throw new AuthError('Credenciales inválidas');

    const accessToken = tokenService.signAccessToken({ sub: user.id, email: user.email });
    return { user: { id: user.id, email: user.email }, accessToken };
  };
};
