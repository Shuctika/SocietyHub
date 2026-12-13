import {
  Box,
  Button,
  MenuItem,
  TextField,
} from "@mui/material";

import {
  Controller,
  useForm,
} from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import FormTextField from "../../components/form/FormTextField";
import { textFieldSx } from "../../components/form/formStyles";

import {
  createComplaintSchema,
  type CreateComplaintFormValues,
} from "../../schemas/complaintSchema";

import { useCategories } from "../../hooks/useCategories";
import { useCreateComplaint } from "../../hooks/useCreateComplaint";

import { useNotification } from "../../context/NotificationContext";

interface CreateComplaintFormProps {
  onClose: () => void;
}

export default function CreateComplaintForm({
  onClose,
}: CreateComplaintFormProps) {
  const { showNotification } = useNotification();

  const {
    data: categories = [],
    isLoading: categoriesLoading,
  } = useCategories();
  console.log("Categories received:", categories);
    console.log("Category count:", categories.length);
  const createComplaint =
    useCreateComplaint();

  const {
    control,
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CreateComplaintFormValues>({
    resolver: zodResolver(
      createComplaintSchema
    ),

    defaultValues: {
      categoryId: null,
      isOtherCategory: false,
      customCategory: null,
      description: "",
    },
  });

  const isOtherCategory =
    watch("isOtherCategory");

  const onSubmit = (
  data: CreateComplaintFormValues
) => {
  const payload = {
    categoryId: data.isOtherCategory
      ? null
      : data.categoryId,

    isOtherCategory:
      data.isOtherCategory,

    customCategory:
      data.isOtherCategory
        ? data.customCategory?.trim() ?? null
        : null,

    description:
      data.description.trim(),
  };

  console.log("FORM DATA:", data);
  console.log("FINAL PAYLOAD:", payload);

  createComplaint.mutate(
    payload,
    {
      onSuccess: () => {
        reset();

        showNotification(
          "Complaint created successfully!",
          "success"
        );

        onClose();
      },

      onError: (error) => {
        console.error(
          "CREATE COMPLAINT ERROR:",
          error
        );
      },
    }
  );
};

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
    >
      {/* Category */}

      <Controller
  name="categoryId"
  control={control}
  render={({ field }) => (
    <TextField
      {...field}
      value={
        isOtherCategory
          ? "__other__"
          : field.value ?? ""
      }
      select
      label="Category"
      fullWidth
      margin="normal"
      sx={textFieldSx}
      disabled={categoriesLoading}
      error={!!errors.categoryId}
      helperText={errors.categoryId?.message}
      onChange={(event) => {
        const value = event.target.value;

        if (value === "__other__") {
          field.onChange(null);

          setValue(
            "isOtherCategory",
            true,
            { shouldValidate: true }
          );

          setValue(
            "customCategory",
            "",
            { shouldValidate: true }
          );
        } else {
          field.onChange(value || null);

          setValue(
            "isOtherCategory",
            false,
            { shouldValidate: true }
          );

          setValue(
            "customCategory",
            null,
            { shouldValidate: true }
          );
        }
      }}
    >
      <MenuItem value="">
        Select category
      </MenuItem>

      {categories.map((category) => (
        <MenuItem
          key={category.id}
          value={category.id}
        >
          {category.name}
        </MenuItem>
      ))}

      {/* Always available */}
      <MenuItem value="__other__">
        Other
      </MenuItem>
    </TextField>
  )}
/>

      {/* Custom category */}

      {isOtherCategory && (
        <FormTextField
          label="Custom Category"
          registration={register(
            "customCategory"
          )}
          error={
            errors.customCategory?.message
          }
          sx={textFieldSx}
        />
      )}

      {/* Description */}

      <FormTextField
        label="Description"
        registration={register(
          "description"
        )}
        error={
          errors.description?.message
        }
        sx={textFieldSx}
      />

      {/* Buttons */}

      <Box sx={{display:"flex",
        justifyContent:"flex-end",
        gap:2,
        mt:2}}>
        <Button
          type="button"
          onClick={onClose}
        >
          Cancel
        </Button>

        <Button
          type="submit"
          variant="contained"
          disabled={
            createComplaint.isPending ||
            categoriesLoading
          }
        >
          {createComplaint.isPending
            ? "Submitting..."
            : "Submit Complaint"}
        </Button>
      </Box>
    </Box>
  );
}