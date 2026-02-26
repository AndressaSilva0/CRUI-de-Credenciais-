import { useMutation, useQueryClient } from "@tanstack/react-query";
import { activateCredential, deactivateCredential } from "../services/api";
import { useToast } from "./useToast";

type UpdateStatusArgs = {
  uuid: string;
  active: boolean;
};

export function useUpdateStatus() {
  const queryClient = useQueryClient();
  const { showToast } = useToast();

  function toggleCredentialStatus({ uuid, active }: UpdateStatusArgs) {
    return active ? activateCredential(uuid) : deactivateCredential(uuid);
  }

  function statusUpdateMessage(isActive: boolean) {
    return `Credencial ${isActive ? "ativada" : "inativada"} com sucesso.`;
  }

  return useMutation({
    mutationFn: toggleCredentialStatus,

    onSuccess: (_, { active }) => {
      queryClient.invalidateQueries({ queryKey: ["credentials"] });
      showToast({
        title: "Status atualizado",
        description: statusUpdateMessage(active),
        type: "success",
      });
    },

    onError: (error: Error) => {
      showToast({
        title: "Erro ao atualizar status",
        description: error.message,
        type: "error",
      });
    },
  });
}
