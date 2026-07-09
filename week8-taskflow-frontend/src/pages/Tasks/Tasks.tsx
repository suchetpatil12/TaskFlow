import { useCallback, useState } from "react";

import {
  Alert,
  Box,
  Button,
  Paper,
  Snackbar,
  Typography,
} from "@mui/material";

import AddRoundedIcon from "@mui/icons-material/AddRounded";

import TaskToolbar from "../../components/task/TaskToolbar";
import TaskTable from "../../components/task/TaskTable";
import TaskDialog, {
  type TaskForm,
} from "../../components/task/TaskDialog";
import DeleteConfirmDialog from "../../components/task/DeleteConfirmDialog";

import { useCreateTask } from "../../api/useCreateTask";
import { useUpdateTask } from "../../hooks/useUpdateTask";
import { useDeleteTask } from "../../hooks/useDeleteTask";
import { useDebounce } from "../../hooks/useDebounce";

const Tasks = () => {

  const [keyword, setKeyword] = useState("");
  const debouncedKeyword =
  useDebounce(keyword);

const [status, setStatus] = useState("");

const [priority, setPriority] = useState("");
  const [open, setOpen] = useState(false);

  const [selectedTask, setSelectedTask] =
    useState<TaskForm | null>(null);

  const [success, setSuccess] = useState(false);

  const [successMessage, setSuccessMessage] =
    useState("");

  const [deleteOpen, setDeleteOpen] =
    useState(false);

  const [taskToDelete, setTaskToDelete] =
    useState<TaskForm | null>(null);

  const createTaskMutation = useCreateTask();

  const updateTaskMutation = useUpdateTask();

  const deleteTaskMutation = useDeleteTask();

  const handleSaveTask = async (
    data: TaskForm
  ) => {

    try {

      if (data.id) {

        await updateTaskMutation.mutateAsync(data);

        setSuccessMessage("Task updated successfully.");

      } else {

        await createTaskMutation.mutateAsync(data);

        setSuccessMessage("Task created successfully.");

      }

      setOpen(false);

      setSelectedTask(null);

      setSuccess(true);

    } catch (error) {

      console.error(error);

    }

  };

  const handleEditTask = useCallback(
  (task: TaskForm) => {

    setSelectedTask(task);

    setOpen(true);

  },
  []
);

  const handleDeleteClick = useCallback(
  (task: TaskForm) => {

    setTaskToDelete(task);

    setDeleteOpen(true);

  },
  []
);

  const confirmDelete = async () => {

    if (!taskToDelete?.id) return;

    try {

      await deleteTaskMutation.mutateAsync(
        taskToDelete.id
      );

      setDeleteOpen(false);

      setTaskToDelete(null);

      setSuccessMessage(
        "Task deleted successfully."
      );

      setSuccess(true);

    } catch (error) {

      console.error(error);

    }

  };

  return (

    <Box>

      {/* Header */}

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 4,
        }}
      >

        <Box>

          <Typography
            variant="h4"
            sx={{
              fontWeight: 800,
            }}
          >
            Task Management
          </Typography>

          <Typography color="text.secondary">
            Manage all your tasks efficiently.
          </Typography>

        </Box>

        <Button
          variant="contained"
          startIcon={<AddRoundedIcon />}
          onClick={() => {

            setSelectedTask(null);

            setOpen(true);

          }}
          sx={{
            borderRadius: 3,
            px: 3,
            textTransform: "none",
            fontWeight: 700,
          }}
        >
          New Task
        </Button>

      </Box>

      <Paper
        elevation={0}
        sx={{
          borderRadius: 4,
          border: "1px solid #E2E8F0",
          p: 3,
        }}
      >

<TaskToolbar
  keyword={keyword}
  status={status}
  priority={priority}
  onKeywordChange={setKeyword}
  onStatusChange={setStatus}
  onPriorityChange={setPriority}
/>

<TaskTable
  keyword={debouncedKeyword}
  status={status}
  priority={priority}
  onEdit={handleEditTask}
  onDelete={handleDeleteClick}
/>

      </Paper>

      <TaskDialog
        open={open}
        onClose={() => {

          setOpen(false);

          setSelectedTask(null);

        }}
        onSubmit={handleSaveTask}
        loading={
          createTaskMutation.isPending ||
          updateTaskMutation.isPending
        }
        initialData={selectedTask}
      />

      <DeleteConfirmDialog
        open={deleteOpen}
        title={taskToDelete?.title ?? ""}
        loading={deleteTaskMutation.isPending}
        onClose={() => {

          setDeleteOpen(false);

          setTaskToDelete(null);

        }}
        onConfirm={confirmDelete}
      />

      <Snackbar
        open={success}
        autoHideDuration={3000}
        onClose={() => setSuccess(false)}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
      >

        <Alert
          severity="success"
          variant="filled"
          onClose={() => setSuccess(false)}
        >
          {successMessage}
        </Alert>

      </Snackbar>

    </Box>

  );

};

export default Tasks;