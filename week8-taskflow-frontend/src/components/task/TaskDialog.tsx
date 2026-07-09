import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";

import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  Stack,
  TextField,
} from "@mui/material";

export interface TaskForm {

  id?: number;

  title: string;

  description: string;

  status: string;

  priority: string;

  dueDate: string;

}

interface Props {

  open: boolean;

  onClose: () => void;

  onSubmit: (data: TaskForm) => void;

  loading?: boolean;

  initialData?: TaskForm | null;

}

const TaskDialog = ({
  open,
  onClose,
  onSubmit,
  loading = false,
  initialData,
}: Props) => {

  const {
    control,
    handleSubmit,
    reset,
  } = useForm<TaskForm>({
    defaultValues: {
      title: "",
      description: "",
      status: "TODO",
      priority: "MEDIUM",
      dueDate: "",
    },
  });

  useEffect(() => {

    if (!open) return;

    if (initialData) {

      reset(initialData);

    } else {

      reset({
        title: "",
        description: "",
        status: "TODO",
        priority: "MEDIUM",
        dueDate: "",
      });

    }

  }, [open, initialData, reset]);

  return (

    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
    >

      <DialogTitle>

        {initialData
          ? "Update Task"
          : "Create Task"}

      </DialogTitle>

      <DialogContent>

        <Stack spacing={3} sx={{ mt: 1 }}>

          <Controller
            name="title"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Title"
                fullWidth
              />
            )}
          />

          <Controller
            name="description"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Description"
                multiline
                rows={4}
                fullWidth
              />
            )}
          />

          <Controller
            name="status"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                select
                label="Status"
                fullWidth
              >
                <MenuItem value="TODO">TODO</MenuItem>
                <MenuItem value="IN_PROGRESS">IN PROGRESS</MenuItem>
                <MenuItem value="REVIEW">REVIEW</MenuItem>
                <MenuItem value="COMPLETED">COMPLETED</MenuItem>
              </TextField>
            )}
          />

          <Controller
            name="priority"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                select
                label="Priority"
                fullWidth
              >
                <MenuItem value="LOW">LOW</MenuItem>
                <MenuItem value="MEDIUM">MEDIUM</MenuItem>
                <MenuItem value="HIGH">HIGH</MenuItem>
              </TextField>
            )}
          />

          <Controller
  name="dueDate"
  control={control}
  render={({ field }) => (
    <TextField
      {...field}
      type="date"
      label="Due Date"
      fullWidth
      slotProps={{
        inputLabel: {
          shrink: true,
        },
      }}
    />
  )}
/>

        </Stack>

      </DialogContent>

      <DialogActions>

        <Button onClick={onClose}>

          Cancel

        </Button>

        <Button
          variant="contained"
          onClick={handleSubmit(onSubmit)}
          disabled={loading}
        >

          {loading
            ? "Saving..."
            : initialData
              ? "Update Task"
              : "Create Task"}

        </Button>

      </DialogActions>

    </Dialog>

  );

};

export default TaskDialog;