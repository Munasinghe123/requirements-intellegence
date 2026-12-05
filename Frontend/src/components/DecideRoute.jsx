export const decideRoute = (user) => {
  if (
    user?.role === "USER" ||
    user?.role === "PRODUCT_OWNER" ||
    user?.role === "CLIENT"
  ) {
    return "/project-dashboard";
  }

  return "/";
};
