import { Typography } from "@mui/material";

interface Props {
  title: string;
  subtitle: string;
}

const AuthHeader = ({
  title,
  subtitle,
}: Props) => {
  return (
    <>
      <Typography
        variant="h3"
        gutterBottom
        sx={{ fontWeight: 700 }}
      >
        {title}
      </Typography>

      <Typography
        color="text.secondary"
        sx={{ mb: 4 }}
      >
        {subtitle}
      </Typography>
    </>
  );
};

export default AuthHeader;