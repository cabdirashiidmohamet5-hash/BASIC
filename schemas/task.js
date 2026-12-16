// import {z} from 'zod';
// export const task=z.object({
//     tittle:z.String().min(1,"tittle is required"),
//     description:z.string().optional(),
//     status:z.enum(['pending','in progress','completed']).optional(),
//     dueDate:z.string().optional()

// })

import { z } from 'zod';

export const task = z.object({
    title: z.string().min(1, "Title is required"),

    description: z.string().optional(),

    status: z.enum([
        'pending',
        'in progress',
        'completed'
    ]).optional(),

    dueDate: z.string().optional()
});