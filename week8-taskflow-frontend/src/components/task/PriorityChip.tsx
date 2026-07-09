import { Chip } from "@mui/material";

interface Props {
  priority: string;
}

const colors = {
  HIGH: "error",
  MEDIUM: "warning",
  LOW: "success",
} as const;

const PriorityChip = ({ priority }: Props) => {

  return (

    <Chip
      label={priority}
      color={colors[priority as keyof typeof colors] ?? "default"}
      size="small"
    />

  );

};

export default PriorityChip;