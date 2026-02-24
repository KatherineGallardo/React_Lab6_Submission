import React from "react";

// import Link so buttons can navigate without refreshing the page
import { Link } from "react-router-dom";

import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";

// import custom hook to access global Context state
import { useUser } from "../context/UserContext";

const Header = () => {

  // pulling the shared name value from Context instead of hardcoding it
  const { name } = useUser();

  return (
    <>
      <AppBar
        position="fixed"
        sx={{ backgroundColor: "#274c77" }} // custom brand color for CodeCraft
      >
        <Toolbar>

          {/* Title stays on the left because flexGrow pushes buttons right */}
          {/* This dynamically updates whenever the Context name changes */}
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            {name
              ? `Welcome ${name} to CodeCraft Intranet`
              : "Welcome to CodeCraft Intranet"}
          </Typography>

          {/* Home Button */}
          {/* component={Link} tells MUI to render this button as a React Router Link */}
          {/* to="/" must match the Home route in App.jsx */}
          <Button 
            color="inherit" 
            component={Link} 
            to="/"
          >
            Home
          </Button>

          {/* Employee Management Button */}
          {/* to="/employee-management" must match the Route path */}
          <Button 
            color="inherit" 
            component={Link} 
            to="/employee-management"
          >
            Employee Management
          </Button>

        </Toolbar>
      </AppBar>

      {/* Spacer so content isn't hidden behind fixed AppBar */}
      <Toolbar />
    </>
  );
};

export default Header;