import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from "@mui/material";

interface Props {

  open: boolean;

  title: string;

  loading?: boolean;

  onClose: () => void;

  onConfirm: () => void;

}

const DeleteConfirmDialog = ({
  open,
  title,
  loading = false,
  onClose,
  onConfirm,
}: Props) => {

  return (

    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
    >

      <DialogTitle
        sx={{
          fontWeight: 700,
        }}
      >
        Delete Task
      </DialogTitle>

      <DialogContent>

        <Typography>

          Are you sure you want to delete

          <Typography
            component="span"
            sx={{
              fontWeight: 700,
            }}
          >
            {" "}
            "{title}"
          </Typography>

          ?

        </Typography>

        <Typography
          sx={{
            mt: 2,
            color: "text.secondary",
          }}
        >
          This action cannot be undone.
        </Typography>

      </DialogContent>

      <DialogActions>

        <Button onClick={onClose}>

          Cancel

        </Button>

        <Button
          color="error"
          variant="contained"
          disabled={loading}
          onClick={onConfirm}
        >
          Delete
        </Button>

      </DialogActions>

    </Dialog>

  );

};

export default DeleteConfirmDialog;