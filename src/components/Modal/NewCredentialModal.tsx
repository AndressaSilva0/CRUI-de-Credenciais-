import React from "react";
import { useCreateCredential } from "../../hooks/useCreateCredential";
import { CredentialForm } from "./CredentialForm";
import type { ServiceType } from "../../services/api";
import type { CredentialFormValues } from "../../schemas/credential.schema";
import type { DynamicParameter } from "../../hooks/useProviderParameters";

interface NewCredentialModalProps {
  onSuccess?: () => void;
  onCancel?: () => void;
}

function buildCreatePayload(
  formValues: CredentialFormValues,
  dynamicParams: DynamicParameter[],
) {
  const filledDynamicFields = formValues.dynamicFields as Record<
    string,
    string
  >;

  return {
    providerUuid: formValues.provider,
    data: {
      description: formValues.name,
      service_type: formValues.serviceType as ServiceType,
      identifier: formValues.name,
      integration_code: null,
      parameters: dynamicParams.map((param) => ({
        credential_parameter_uuid: param.credential_parameter_uuid,
        value: filledDynamicFields?.[param.credential_parameter_uuid] || "",
      })),
    },
  };
}

export const NewCredentialModal: React.FC<NewCredentialModalProps> = ({
  onSuccess,
  onCancel,
}) => {
  const { mutate: createCredential, isPending } = useCreateCredential();

  const handleCreate = (
    formValues: CredentialFormValues,
    dynamicParams?: DynamicParameter[],
  ) => {
    const payload = buildCreatePayload(formValues, dynamicParams || []);
    createCredential(payload, {
      onSuccess: () => onSuccess?.(),
    });
  };

  return (
    <CredentialForm
      onSubmit={handleCreate}
      onCancel={onCancel}
      isSubmitting={isPending}
      submitLabel="Adicionar"
    />
  );
};
