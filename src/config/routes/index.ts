export const publicRoutes = {
  HOME: "/",
  GET_STARTED: "/auth/get-started",
};

export const privateRoutes = {
  OVERVIEW: "/private/ws/overview",
  PROJECTS: "/private/ws/projects",
};

export type PublicRoute = keyof typeof publicRoutes;
export type PrivateRoute = keyof typeof privateRoutes;

export const getPublicRoute = (route: PublicRoute): string => publicRoutes[route];
export const getPrivateRoute = ({ route, segment }: { route: PrivateRoute; segment?: string }): string => {
  const routePath = privateRoutes[route];
  if (segment) return routePath.replace(":workspace", segment);
  return routePath;
};
