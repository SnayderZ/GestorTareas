import { z } from 'zod';

export const createTaskSchema = z.object({
  title: z.string().trim().min(1).max(120),
  description: z.string().trim().max(1000).optional().default(''),
  dueDate: z.string().datetime().optional().nullable()
});

export const updateTaskSchema = z.object({
  title: z.string().trim().min(1).max(120).optional(),
  description: z.string().trim().max(1000).optional(),
  status: z.enum(['pending', 'in_progress', 'done']).optional(),
  dueDate: z.string().datetime().optional().nullable()
});
