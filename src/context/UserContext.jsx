// react tools for creating and managing shared state - STORED IN CONTEXT FOLDER 
import React, { createContext, useContext, useState } from "react";

  //create a Context so components can share state without passing props through Ap
const UserContext = createContext(null);

// provider component where the global state lives.
export const UserProvider = ({ children }) => {


    //global state - lives in context NOT APP

  const [name, setName] = useState("");

  // What we are exposing to the rest of the app
  const value = { name, setName };

  return (
    
    //Wrap children so they can access name and setName
    
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};

  // Custom hook for cleaner access to Context, like in context/mui example 
export const useUser = () => {
  const context = useContext(UserContext);
  
  return context;
};