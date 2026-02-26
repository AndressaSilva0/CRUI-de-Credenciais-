import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createCredential,
  type CreateCredential,
  type Credential,
} from "../services/api";
import { useToast } from "./useToast";

type CreateCredentialArgs = {
  providerUuid: string;
  data: CreateCredential;
};

const REFRESH_DELAY_MS = 3000;

export function useCreateCredential() {
  const queryClient = useQueryClient();
  const { showToast } = useToast();

  function addCredentialToCache(newCredential: Credential) {
    queryClient.setQueryData<Credential[]>(["credentials"], (currentList) => {
      if (Array.isArray(currentList)) return [newCredential, ...currentList];
      return [newCredential];
    });
  }

  function scheduleCredentialRefetch() {
    setTimeout(() => {
      void queryClient.invalidateQueries({ queryKey: ["credentials"] });
    }, REFRESH_DELAY_MS);
  }

  return useMutation({
    mutationFn: ({ providerUuid, data }: CreateCredentialArgs) =>
      createCredential(providerUuid, data),

    onSuccess: (newCredential: Credential) => {
      const credentialReturnedById = !!newCredential?.credential_uuid;

      if (credentialReturnedById) {
        addCredentialToCache(newCredential);
      } else {
        scheduleCredentialRefetch();
      }

      showToast({
        title: "Sucesso!",
        description: "Credencial criada com sucesso.",
        type: "success",
      });
    },

    onError: (error: Error) => {
      showToast({
        title: "Erro ao criar credencial",
        description: error.message,
        type: "error",
      });
    },
  });
}
