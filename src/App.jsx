import React from "react";
import UserCard from "./components/UserCard";
import "./App.css";

const App = () => {
  const userData = {
    name: "T.Spoorthi.",
    role: "Frontend Developer",
    status: "Active",
  };

  return (
    <div className="app-container">
      <UserCard user={userData} />
    </div>
  );
};

export default App;