import React from "react";
import { useUpdateCredential } from "../../hooks/useUpdateCredential";
import { CredentialForm } from "./CredentialForm";
import type { ServiceType, Credential } from "../../services/api";
import type { CredentialFormValues } from "../../schemas/credential.schema";
import type { DynamicParameter } from "../../hooks/useProviderParameters";

interface EditCredentialModalProps {
  credential: Credential;
  onSuccess?: () => void;
  onCancel?: () => void;
}

function findExistingValueUuid(
  credential: Credential,
  parameterUuid: string,
): string {
  const existingValue = credential.credential_values?.find(
    (credentialValue) => credentialValue.parameter?.uuid === parameterUuid,
  );
  return existingValue?.uuid ?? parameterUuid;
}

function buildUpdatePayload(
  formValues: CredentialFormValues,
  dynamicParams: DynamicParameter[],
  credential: Credential,
) {
  const filledDynamicFields = formValues.dynamicFields as Record<
    string,
    string
  >;

  return {
    uuid: credential.credential_uuid,
    data: {
      description: formValues.name,
      service_type: formValues.serviceType as ServiceType,
      identifier: formValues.name,
      integration_code: credential.integration_code,
      credentials: dynamicParams.map((param) => ({
        uuid: findExistingValueUuid(
          credential,
          param.credential_parameter_uuid,
        ),
        value: filledDynamicFields?.[param.credential_parameter_uuid] || "",
      })),
    },
  };
}

export const EditCredentialModal: React.FC<EditCredentialModalProps> = ({
  credential,
  onSuccess,
  onCancel,
}) => {
  const { mutate: updateCredential, isPending } = useUpdateCredential();

  const handleUpdate = (
    formValues: CredentialFormValues,
    dynamicParams?: DynamicParameter[],
  ) => {
    const payload = buildUpdatePayload(
      formValues,
      dynamicParams || [],
      credential,
    );
    updateCredential(payload, {
      onSuccess: () => onSuccess?.(),
    });
  };

  return (
    <CredentialForm
      initialData={credential}
      onSubmit={handleUpdate}
      onCancel={onCancel}
      isSubmitting={isPending}
      submitLabel="Salvar alterações"
    />
  );
};
