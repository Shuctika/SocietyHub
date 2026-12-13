import {
  Box,
  Button,
  Card,
  CardContent,
  Dialog,
  DialogContent,
  DialogTitle,
  Typography,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";

import { useState } from "react";
import { useCategories } from "../../hooks/useCategories";
import CreateCategoryForm from "../../components/admin/CreateCategoryForm";

export default function AdminCategories() {
  const [openCreate, setOpenCreate] =
    useState(false);

  const {
    data: categories = [],
    isLoading,
    isError,
  } = useCategories();

  return (
    <Box>

      {/* Header */}

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Box>
          <Typography
            variant="h4"
            sx={{fontWeight:"bold"}}
          >
            Categories
          </Typography>

          <Typography
            color="text.secondary"
          >
            Manage complaint categories
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() =>
            setOpenCreate(true)
          }
        >
          Add Category
        </Button>
      </Box>


      {/* Loading */}

      {isLoading && (
        <Typography>
          Loading categories...
        </Typography>
      )}


      {/* Error */}

      {isError && (
        <Typography color="error">
          Failed to load categories.
        </Typography>
      )}


      {/* Categories */}

      {!isLoading && !isError && (
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fill, minmax(220px, 1fr))",
            gap: 2,
          }}
        >
          {categories.map((category) => (
            <Card key={category.id}>
              <CardContent>
                <Typography
                  variant="h6"
                >
                  {category.name}
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                >
                  Active
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      )}


      {/* Create Category Dialog */}

      <Dialog
        open={openCreate}
        onClose={() =>
          setOpenCreate(false)
        }
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          Create Category
        </DialogTitle>

        <DialogContent>
          <CreateCategoryForm
            onClose={() =>
              setOpenCreate(false)
            }
          />
        </DialogContent>
      </Dialog>

    </Box>
  );
}