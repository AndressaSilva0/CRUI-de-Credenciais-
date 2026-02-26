import { useQuery } from "@tanstack/react-query";
import { fetchProviders, type Provider } from "../services/api";

export function useProviders() {
  return useQuery<Provider[]>({
    queryKey: ["providers"],
    queryFn: fetchProviders,
  });
}
