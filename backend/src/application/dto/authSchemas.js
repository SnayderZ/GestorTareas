import { z } from 'zod';

export const registerSchema = z.object({
  email: z.string().email().max(160),
  password: z
    .string()
    .min(10, 'La contraseña debe tener al menos 10 caracteres')
    .max(128)
    .regex(/[A-Z]/, 'Debe incluir mayúscula')
    .regex(/[a-z]/, 'Debe incluir minúscula')
    .regex(/[0-9]/, 'Debe incluir número')
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1)
});
