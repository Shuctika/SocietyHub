import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Box, Button } from "@mui/material";

import FormTextField from "../form/FormTextField";
import { textFieldSx } from "../form/formStyles";

import {
  createCategorySchema,
  type CreateCategoryFormValues,
} from "../../schemas/categorySchema";

import { useCreateCategory } from "../../hooks/useCreateCategory";
import { useNotification } from "../../context/NotificationContext";

interface CreateCategoryFormProps {
  onClose: () => void;
}

export default function CreateCategoryForm({
  onClose,
}: CreateCategoryFormProps) {
  const { showNotification } = useNotification();

  const createCategory = useCreateCategory();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateCategoryFormValues>({
    resolver: zodResolver(createCategorySchema),
    defaultValues: {
      name: "",
    },
  });

  const onSubmit = (
    data: CreateCategoryFormValues
  ) => {
    createCategory.mutate(data, {
      onSuccess: () => {
        reset();

        showNotification(
          "Category created successfully!",
          "success"
        );

        onClose();
      },

      onError: () => {
        showNotification(
          "Failed to create category.",
          "error"
        );
      },
    });
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
    >
      <FormTextField
        label="Category Name"
        registration={register("name")}
        error={errors.name?.message}
        sx={textFieldSx}
      />

      <Box
      sx={{display:"flex",
        justifyContent:"flex-end",
        gap:2,
        mt:2}}
      >
        <Button
          type="button"
          onClick={onClose}
        >
          Cancel
        </Button>

        <Button
          type="submit"
          variant="contained"
          disabled={createCategory.isPending}
        >
          {createCategory.isPending
            ? "Creating..."
            : "Create Category"}
        </Button>
      </Box>
    </Box>
  );
}