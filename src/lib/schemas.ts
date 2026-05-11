import { z } from 'zod';

export const TaskSchema = z.object({
    id: z.number(),
    title: z.string().min(3, "Title must be at least 3 characters"),
    description: z.string().nullable(),
    status: z.enum(['pending', 'in_progress', 'completed']),
});

export const AuthSchema = z.object({
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    name: z.string().optional(),
});

export type Task = z.infer<typeof TaskSchema>;