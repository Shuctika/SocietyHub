import {
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
} from "@mui/material";

import { useState } from "react";

import CreateStaffForm from "../admin/CreateStaff";
import AppNotification from "../../components/common/AppNotification";
import CreateCategoryForm from "../../components/admin/CreateCategoryForm";

export default function AdminDashboard() {
  const [openCreateStaff, setOpenCreateStaff] = useState(false);
  const [openCreateCategory, setOpenCreateCategory] =useState(false);
  const [notification, setNotification] = useState({
  open: false,
  message: "",
  severity: "success" as "success" | "error",
  });
  return (
    <>
      <h5>Admin Dashboard</h5>

      <Button
        variant="contained"
        onClick={() => setOpenCreateStaff(true)}
      >
        Add Staff
      </Button>

      <Button
        variant="contained"
        onClick={() => setOpenCreateCategory(true)}>
          Create Category
      </Button>
      
      {/* Category create dialog */}
      <Dialog
        open={openCreateCategory}
        onClose={() => setOpenCreateCategory(false)}
        fullWidth
        maxWidth="sm">
        <DialogTitle>
          Create Category
        </DialogTitle>
        <DialogContent>
          <CreateCategoryForm
            onClose={() =>
              setOpenCreateCategory(false)
            }
         />
        </DialogContent>
      </Dialog>

      {/* Create Staff dialog */}
      <Dialog
        open={openCreateStaff}
        onClose={() => setOpenCreateStaff(false)}
        fullWidth
        maxWidth="sm"
      >
      <CreateStaffForm
        onClose={() => setOpenCreateStaff(false)}
        onSuccess={(message) => {
          setNotification({
            open: true,
            message,
            severity: "success",
            });
          }}
        onError={(message) => {
          setNotification({
            open: true,
            message,
            severity: "error",
          });
        }}
        />
      </Dialog>
      <AppNotification
        open={notification.open}
        message={notification.message}
        severity={notification.severity}
        onClose={() =>
          setNotification((prev) => ({
          ...prev,
          open: false,
        }))
      }
    />
    </>
  );
}