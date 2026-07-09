import { Tabs, Tab } from "@mui/material";

interface Props {
  value: number;
  onChange: (
    event: React.SyntheticEvent,
    newValue: number
  ) => void;
}

const AuthTabs = ({
  value,
  onChange,
}: Props) => {
  return (
    <Tabs
      value={value}
      onChange={onChange}
      variant="fullWidth"
      sx={{
        mb: 5,

        "& .MuiTabs-indicator": {
          display: "none",
        },

        "& .MuiTab-root": {
          textTransform: "none",
          fontWeight: 700,
          borderRadius: 3,
          mx: 0.5,
          minHeight: 54,
        },

        "& .Mui-selected": {
          bgcolor: "#fff",
          boxShadow:
            "0 4px 15px rgba(0,0,0,.08)",
        },

        bgcolor: "#EEF2FF",
        borderRadius: 4,
        p: 0.5,
      }}
    >
      <Tab label="Sign In" />
      <Tab label="Create Account" />
    </Tabs>
  );
};

export default AuthTabs;