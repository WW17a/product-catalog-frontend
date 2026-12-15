import { useQuery } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { hasLoginMarker } from "../../../shared/utils/authStorage";

export const fetchCurrentUser = async ({ signal }) => {
  // Keep the API client (and its auth/notification dependencies) out of the
  // initial bundle for logged-out visitors.
  const { getMe } = await import("../../../shared/utils/api");
  return getMe(signal);
};

export const useCurrentUser = () => {
  const user = useSelector((state) => state.user);
  const isLoggedIn = hasLoginMarker() || !!user?.email;

  return useQuery({
    queryKey: ["currentUser"],
    queryFn: fetchCurrentUser,
    enabled: isLoggedIn,
    staleTime: 1 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
};
