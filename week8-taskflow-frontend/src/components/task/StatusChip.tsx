import { Chip } from "@mui/material";

interface Props {
  status: string;
}

const colors = {
  TODO: "default",
  IN_PROGRESS: "warning",
  REVIEW: "secondary",
  COMPLETED: "success",
} as const;

const StatusChip = ({ status }: Props) => {

  return (

    <Chip
      label={status.replace("_", " ")}
      color={colors[status as keyof typeof colors] ?? "default"}
      size="small"
    />

  );

};

export default StatusChip;