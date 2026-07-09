import {
  Avatar,
  Box,
  Card,
  CardContent,
  Chip,
  Typography,
} from "@mui/material";

const Team = () => {

  const members = [
    {
      name: localStorage.getItem("fullName"),
      email: localStorage.getItem("email"),
      role: localStorage.getItem("role"),
    },
  ];

  return (

    <Box>

      <Typography
        variant="h4"
        sx={{
          fontWeight: 800,
          mb: 4,
        }}
      >
        Team
      </Typography>

      {members.map((member) => (

        <Card
          key={member.email}
          sx={{
            borderRadius: 4,
            mb: 2,
          }}
        >

          <CardContent>

            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: 3,
              }}
            >

              <Avatar
                sx={{
                  width: 60,
                  height: 60,
                  bgcolor: "#2563EB",
                }}
              >
                {member.name?.charAt(0)}
              </Avatar>

              <Box>

                <Typography
                  variant="h6"
                >
                  {member.name}
                </Typography>

                <Typography color="text.secondary">
                  {member.email}
                </Typography>

              </Box>

              <Box sx={{ flexGrow: 1 }} />

              <Chip
                label={member.role}
                color={
                  member.role === "ADMIN"
                    ? "error"
                    : "primary"
                }
              />

            </Box>

          </CardContent>

        </Card>

      ))}

    </Box>

  );

};

export default Team;