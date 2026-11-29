export function getUserRole(user) {
  const namespace = "http://localhost:5173";

  if (user) {
    const roles = user?.[`${namespace}/roles`] || [];
    return roles[0];
  }
  return "";
}

export function isAdmin(role) {
  return role.toLowerCase() === "admin" ? true : false;
}
