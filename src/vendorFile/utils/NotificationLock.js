let pendingRoute: { name: string; params?: any } | null = null;

export const setPendingNotificationRoute = (route: { name: string; params?: any }) => {
  pendingRoute = route;
};

export const getPendingNotificationRoute = () => pendingRoute;

export const clearPendingNotificationRoute = () => {
  pendingRoute = null;
};
