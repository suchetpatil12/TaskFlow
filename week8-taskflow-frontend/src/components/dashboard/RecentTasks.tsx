import {
  Card,
  CardContent,
  Divider,
  List,
  ListItem,
  ListItemText,
  Typography,
} from "@mui/material";

import { useDashboard } from "../../hooks/useDashboard";

const RecentTasks = () => {

  const { data, isLoading } = useDashboard();

  if (isLoading || !data) {
    return (
      <Card
        elevation={0}
        sx={{
          borderRadius: 5,
          border: "1px solid #E2E8F0",
        }}
      >
        <CardContent>
          Loading...
        </CardContent>
      </Card>
    );
  }

  const items = [
    {
      title: "Todo Tasks",
      value: data.todoTasks,
    },
    {
      title: "In Progress",
      value: data.inProgressTasks,
    },
    {
      title: "Review",
      value: data.reviewTasks,
    },
    {
      title: "Completed",
      value: data.completedTasks,
    },
    {
      title: "Overdue",
      value: data.overdueTasks,
    },
  ];

  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 5,
        border: "1px solid #E2E8F0",
        height: "100%",
      }}
    >
      <CardContent>

        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            mb: 2,
          }}
        >
          Task Summary
        </Typography>

        <List>

          {items.map((item) => (

            <div key={item.title}>

              <ListItem>

                <ListItemText
                  primary={item.title}
                />

                <Typography
                  sx={{ fontWeight: 700 }}
                >
                  {item.value}
                </Typography>

              </ListItem>

              <Divider />

            </div>

          ))}

        </List>

      </CardContent>
    </Card>
  );

};

export default RecentTasks;