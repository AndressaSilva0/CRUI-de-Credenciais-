import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  updateCredential,
  type UpdateCredential,
  type Credential,
} from "../services/api";
import { useToast } from "./useToast";

type UpdateCredentialArgs = {
  uuid: string;
  data: UpdateCredential;
};

const REVALIDATION_DELAY_MS = 2000;

export function useUpdateCredential() {
  const queryClient = useQueryClient();
  const { showToast } = useToast();

  function replaceCredentialInCache(
    updatedCredential: Credential,
    credentialUuid: string,
  ) {
    queryClient.setQueryData<Credential[]>(["credentials"], (currentList) => {
      if (!Array.isArray(currentList)) return currentList;

      return currentList.map((credential) => {
        const isTheUpdatedOne = credential.credential_uuid === credentialUuid;
        return isTheUpdatedOne
          ? { ...credential, ...(updatedCredential ?? {}) }
          : credential;
      });
    });
  }

  function scheduleCredentialRevalidation() {
    setTimeout(() => {
      void queryClient.invalidateQueries({ queryKey: ["credentials"] });
    }, REVALIDATION_DELAY_MS);
  }

  return useMutation({
    mutationFn: ({ uuid, data }: UpdateCredentialArgs) =>
      updateCredential(uuid, data),

    onSuccess: (updatedCredential: Credential, { uuid }) => {
      replaceCredentialInCache(updatedCredential, uuid);
      scheduleCredentialRevalidation();
      showToast({
        title: "Sucesso!",
        description: "Credencial atualizada com sucesso.",
        type: "success",
      });
    },

    onError: (error: Error) => {
      showToast({
        title: "Erro ao atualizar credencial",
        description: error.message,
        type: "error",
      });
    },
  });
}
