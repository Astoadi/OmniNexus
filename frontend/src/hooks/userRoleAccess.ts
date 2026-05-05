import { useAuth } from "./useAuth";

export const useRoleAccess = (allowedRoles: string[]) => {
  const { role, isAuthenticated } = useAuth();

  const hasAccess = isAuthenticated && role && allowedRoles.includes(role);

  return { hasAccess, currentRole: role };
};
