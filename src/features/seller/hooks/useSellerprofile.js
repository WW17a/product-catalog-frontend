import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getSellerProfile,
  updateSellerProfile,
  changeSellerPassword,
} from "../api/profile";

export const useGetSellerProfile = () =>
  useQuery({
    queryKey: ["seller-profile"],
    queryFn: ({ signal }) => getSellerProfile(signal),
    staleTime: 2 * 60 * 1000,
    refetchOnWindowFocus: false,
  });

export const useUpdateSellerProfile = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateSellerProfile,
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: ["seller-profile"],
      }),
  });
};

export const useChangeSellerPassword = () =>
  useMutation({
    mutationFn: changeSellerPassword,
  });
