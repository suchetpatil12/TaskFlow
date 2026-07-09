import {
  Box,
  MenuItem,
  TextField,
} from "@mui/material";

interface Props {

  keyword: string;

  status: string;

  priority: string;

  onKeywordChange: (value: string) => void;

  onStatusChange: (value: string) => void;

  onPriorityChange: (value: string) => void;

}

const TaskToolbar = ({
  keyword,
  status,
  priority,
  onKeywordChange,
  onStatusChange,
  onPriorityChange,
}: Props) => {

  return (

    <Box
      sx={{
        display: "flex",
        gap: 2,
        mb: 3,
        flexWrap: "wrap",
      }}
    >

      <TextField
        label="Search"
        value={keyword}
        onChange={(e) =>
          onKeywordChange(e.target.value)
        }
        placeholder="Search task..."
        size="small"
        sx={{ width: 300 }}
      />

      <TextField
        select
        label="Status"
        value={status}
        onChange={(e) =>
          onStatusChange(e.target.value)
        }
        size="small"
        sx={{ width: 180 }}
      >

        <MenuItem value="">
          All
        </MenuItem>

        <MenuItem value="TODO">
          Todo
        </MenuItem>

        <MenuItem value="IN_PROGRESS">
          In Progress
        </MenuItem>

        <MenuItem value="REVIEW">
          Review
        </MenuItem>

        <MenuItem value="COMPLETED">
          Completed
        </MenuItem>

      </TextField>

      <TextField
        select
        label="Priority"
        value={priority}
        onChange={(e) =>
          onPriorityChange(e.target.value)
        }
        size="small"
        sx={{ width: 180 }}
      >

        <MenuItem value="">
          All
        </MenuItem>

        <MenuItem value="HIGH">
          High
        </MenuItem>

        <MenuItem value="MEDIUM">
          Medium
        </MenuItem>

        <MenuItem value="LOW">
          Low
        </MenuItem>

      </TextField>

    </Box>

  );

};

export default TaskToolbar;