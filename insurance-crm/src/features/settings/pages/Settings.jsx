import React from "react";
import { useSelector } from "react-redux";

const Settings = () => {
  const { user, roles, isAuthenticated } = useSelector((state) => state.auth);
  console.log("user", user);
  console.log("roles", roles);
  console.log("isAuthenticated", isAuthenticated);

  return <div>Settings</div>;
};

export default Settings;
