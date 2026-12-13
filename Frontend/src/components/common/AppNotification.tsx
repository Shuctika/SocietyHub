import {
  Alert,
  Snackbar,
  Slide,
  type AlertColor,
} from "@mui/material";

import type { TransitionProps } from "@mui/material/transitions";

interface AppNotificationProps {
  open: boolean;
  message: string;
  severity: AlertColor;
  onClose: () => void;
}

function SlideDown(
  props: TransitionProps & {
    children: React.ReactElement;
  }
) {
  return <Slide {...props} direction="down" />;
}

export default function AppNotification({
  open,
  message,
  severity,
  onClose,
}: AppNotificationProps) {
  return (
    <Snackbar
      open={open}
      autoHideDuration={3000}
      onClose={onClose}
      anchorOrigin={{
        vertical: "top",
        horizontal: "center",
      }}
      slots={{
        transition: SlideDown,
      }}
    >
      <Alert
        onClose={onClose}
        severity={severity}
        variant="filled"
        sx={{
          minWidth: 300,
        }}
      >
        {message}
      </Alert>
    </Snackbar>
  );
}