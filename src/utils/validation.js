import { z } from 'zod';

export const createTaskSchema = z.object({
  text: z.string().trim().min(1).max(255)
});

export const updateTaskSchema = z.object({
  text: z.string().trim().min(1).max(255).optional(),
  completed: z.boolean().optional()
});
