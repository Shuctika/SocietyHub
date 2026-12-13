import { z } from "zod";

export const createComplaintSchema = z
  .object({
    categoryId: z.string().nullable(),

    isOtherCategory: z.boolean(),

    customCategory: z.string().nullable(),

    description: z
      .string()
      .trim()
      .min(5, "Description must be at least 5 characters")
      .max(
        500,
        "Description cannot exceed 500 characters"
      ),
  })
  .superRefine((data, ctx) => {
    if (data.isOtherCategory) {
      if (!data.customCategory?.trim()) {
        ctx.addIssue({
          code: "custom",
          path: ["customCategory"],
          message: "Custom category is required",
        });
      }
    } else {
      if (!data.categoryId) {
        ctx.addIssue({
          code: "custom",
          path: ["categoryId"],
          message: "Please select a category",
        });
      }
    }
  });

export type CreateComplaintFormValues =
  z.infer<typeof createComplaintSchema>;