import React, { useMemo, useState } from "react";

import {
  Box,
  CircularProgress,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";

import {
  DataGrid,
  type GridColDef,
} from "@mui/x-data-grid";

import EditRoundedIcon from "@mui/icons-material/EditRounded";
import DeleteRoundedIcon from "@mui/icons-material/DeleteRounded";

import { useTasks } from "../../hooks/useTasks";
import { isAdmin } from "../../utils/auth";

import StatusChip from "./StatusChip";
import PriorityChip from "./PriorityChip";

interface Props {
  keyword: string;
  status: string;
  priority: string;
  onEdit: (task: any) => void;
  onDelete: (task: any) => void;
}

const TaskTable = ({
  keyword,
  status,
  priority,
  onEdit,
  onDelete,
}: Props) => {

  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 5,
  });

  const {
    data,
    isLoading,
    isError,
  } = useTasks(
    paginationModel.page,
    paginationModel.pageSize,
    keyword,
    status,
    priority
  );

  const columns = useMemo<GridColDef[]>(
    () => [
      {
        field: "title",
        headerName: "Title",
        flex: 1.6,
        minWidth: 220,
      },

      {
        field: "status",
        headerName: "Status",
        flex: 1,
        minWidth: 150,
        renderCell: (params) => (
          <StatusChip status={params.value} />
        ),
      },

      {
        field: "priority",
        headerName: "Priority",
        flex: 1,
        minWidth: 140,
        renderCell: (params) => (
          <PriorityChip priority={params.value} />
        ),
      },

      {
        field: "dueDate",
        headerName: "Due Date",
        flex: 1,
        minWidth: 150,
      },

      {
        field: "actions",
        headerName: "Actions",
        width: isAdmin() ? 130 : 70,
        sortable: false,
        filterable: false,
        align: "center",
        headerAlign: "center",

        renderCell: (params) => (
          <Stack direction="row" spacing={1}>

            <Tooltip title="Edit Task">
              <IconButton
                color="primary"
                size="small"
                onClick={() => onEdit(params.row)}
              >
                <EditRoundedIcon fontSize="small" />
              </IconButton>
            </Tooltip>

            {isAdmin() && (
              <Tooltip title="Delete Task">
                <IconButton
                  color="error"
                  size="small"
                  onClick={() => onDelete(params.row)}
                >
                  <DeleteRoundedIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            )}

          </Stack>
        ),
      },
    ],
    [onEdit, onDelete]
  );

  if (isLoading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          py: 8,
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (isError) {
    return (
      <Typography color="error">
        Failed to load tasks.
      </Typography>
    );
  }

  return (
    <Box
      sx={{
        height: 620,

        "& .MuiDataGrid-columnHeaders": {
          bgcolor: "#F8FAFC",
          fontWeight: 700,
        },

        "& .MuiDataGrid-row:hover": {
          bgcolor: "#F8FAFC",
        },
      }}
    >
      <DataGrid
    rows={data?.content ?? []}
    columns={columns}

    paginationMode="server"

    rowCount={data?.totalElements ?? 0}

    paginationModel={paginationModel}

    onPaginationModelChange={setPaginationModel}

    pageSizeOptions={[5,10,20,50]}
/>
    </Box>
  );
};

export default React.memo(TaskTable);