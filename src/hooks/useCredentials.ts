import { useQuery } from "@tanstack/react-query";
import { fetchCredentials } from "../services/api";

export function useCredentials() {
  return useQuery({
    queryKey: ["credentials"],
    queryFn: fetchCredentials,
  });
}
