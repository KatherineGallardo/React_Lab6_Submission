import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

// Import Context provider
import { UserProvider } from "./context/UserContext";

// this renders the app 

  //NOTE TO SELF: BrowserRouter already exists inside App.jsx. Only wrap with UserProvider here.

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <UserProvider>
      <App />
    </UserProvider>
  </React.StrictMode>
);