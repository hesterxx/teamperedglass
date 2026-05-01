import { z } from "zod";

export const createKnowledgeSchema = z.object({
  body: z.object({
    question: z.string().min(3, "Question must be at least 3 characters").optional(),
    answer: z.string({ message: "Answer is required" }).min(3, "Answer must be at least 3 characters"),
    category: z.string().optional(),
    tags: z.array(z.string()).optional(),
    metadata: z.record(z.string(), z.unknown()).optional(),
    isActive: z.boolean().optional(),
  }),
});

export const updateKnowledgeSchema = z.object({
  body: z.object({
    question: z.string().min(3, "Question must be at least 3 characters").optional(),
    answer: z.string().min(3, "Answer must be at least 3 characters").optional(),
    category: z.string().optional(),
    tags: z.array(z.string()).optional(),
    metadata: z.record(z.string(), z.unknown()).optional(),
    isActive: z.boolean().optional(),
  }),
  params: z.object({
    id: z.string({ message: "Knowledge base ID is required" }).uuid(),
  }),
});
