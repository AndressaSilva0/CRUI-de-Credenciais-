import React from "react";
import { useForm, useWatch, type Path } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { styled } from "@stitches/react";

import {
  credentialSchema,
  type CredentialFormValues,
} from "../../schemas/credential.schema";
import { useProviders } from "../../hooks/useProviders";
import {
  useProviderParameters,
  type DynamicParameter,
} from "../../hooks/useProviderParameters";
import type { Credential } from "../../services/api";
import { Alert } from "../Alert";

const FormContainer = styled("form", {
  display: "flex",
  flexDirection: "column",
  gap: "24px",
});

const FieldGroup = styled("div", {
  display: "flex",
  flexDirection: "column",
  gap: "4px",
});

const Label = styled("label", {
  fontSize: "14px",
  fontWeight: "500",
  color: "#475569",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
});

const RequiredTag = styled("span", {
  backgroundColor: "#FFF7ED",
  color: "#EA580C",
  padding: "2px 10px",
  borderRadius: "100px",
  fontSize: "10px",
  fontWeight: "600",
  letterSpacing: "0.025em",
});

const Select = styled("select", {
  appearance: "none",
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23475569' stroke-width='2'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
  backgroundRepeat: "no-repeat",
  backgroundPosition: "right 14px center",
  backgroundSize: "16px",
  padding: "10px 40px 10px 14px",
  borderRadius: "8px",
  border: "1px solid #CBD5E1",
  fontSize: "14px",
  backgroundColor: "white",
  color: "#1E293B",
  transition: "all 200ms",
  "&:focus": {
    outline: "none",
    borderColor: "#0052CC",
    boxShadow: "0 0 0 2px rgba(0, 82, 204, 0.1)",
  },
  "&:disabled": {
    backgroundColor: "#F8FAFC",
  },
});

const Input = styled("input", {
  padding: "10px 14px",
  borderRadius: "8px",
  border: "1px solid #CBD5E1",
  fontSize: "14px",
  backgroundColor: "white",
  color: "#1E293B",
  transition: "all 200ms",
  "&:focus": {
    outline: "none",
    borderColor: "#0052CC",
    boxShadow: "0 0 0 2px rgba(0, 82, 204, 0.1)",
  },
  "&:disabled": {
    backgroundColor: "#F8FAFC",
    cursor: "not-allowed",
  },
});

const ErrorMessage = styled("div", {
  marginTop: "4px",
});

const ActionsContainer = styled("div", {
  display: "flex",
  gap: "12px",
  justifyContent: "flex-end",
  marginTop: "24px",
  "@media (max-width: 640px)": {
    flexDirection: "column-reverse",
    "& > button": {
      width: "100%",
    },
  },
});

const Button = styled("button", {
  padding: "12px 24px",
  borderRadius: "8px",
  fontWeight: "600",
  fontSize: "14px",
  cursor: "pointer",
  border: "none",
  transition: "all 200ms",

  variants: {
    variant: {
      primary: {
        backgroundColor: "#0052CC",
        color: "white",
        "&:hover:not(:disabled)": {
          backgroundColor: "#0043A6",
        },
        "&:disabled": {
          opacity: 0.5,
          cursor: "not-allowed",
        },
      },
      secondary: {
        backgroundColor: "#F1F5F9",
        color: "#475569",
        "&:hover": {
          backgroundColor: "#E2E8F0",
          color: "#0F172A",
        },
      },
    },
  },
  defaultVariants: {
    variant: "primary",
  },
});

interface CredentialFormProps {
  initialData?: Credential;
  onSubmit: (
    data: CredentialFormValues,
    dynamicParams?: DynamicParameter[],
  ) => void;
  onCancel?: () => void;
  isSubmitting?: boolean;
  submitLabel?: string;
}

function buildInitialDynamicFields(existingCredential?: Credential) {
  const initialFields: Record<string, string> = {};

  if (!Array.isArray(existingCredential?.credential_values)) {
    return initialFields;
  }

  for (const credentialValue of existingCredential.credential_values) {
    const parameterUuid =
      credentialValue.parameter?.uuid ?? credentialValue.uuid;
    if (parameterUuid) {
      initialFields[parameterUuid] = credentialValue.value ?? "";
    }
  }

  return initialFields;
}

function getDynamicFieldError(
  errors: Record<string, { message?: string }>,
  parameterUuid: string,
) {
  return errors?.[parameterUuid]?.message;
}

export const CredentialForm: React.FC<CredentialFormProps> = ({
  initialData,
  onSubmit,
  onCancel,
  isSubmitting,
  submitLabel = "Salvar",
}) => {
  const {
    data: providers,
    isLoading: isLoadingProviders,
    error: providersError,
  } = useProviders();

  const initialDynamicFields = buildInitialDynamicFields(initialData);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<CredentialFormValues>({
    resolver: yupResolver(credentialSchema),
    mode: "onBlur",
    defaultValues: {
      provider: initialData?.provider.uuid || "",
      name: initialData?.identifier || initialData?.description || "",
      serviceType: initialData?.service_type || "",
      dynamicFields: initialDynamicFields,
    },
  });

  const selectedProviderUuid = useWatch({ control, name: "provider" });
  const { data: dynamicParameters, isLoading: isLoadingParams } =
    useProviderParameters(selectedProviderUuid);

  if (import.meta.env.DEV && dynamicParameters) {
    console.log("[CredentialForm] dynamicParameters:", dynamicParameters);
  }

  const dynamicFieldErrors = errors.dynamicFields as Record<
    string,
    { message?: string }
  >;

  return (
    <FormContainer
      onSubmit={handleSubmit((data) => onSubmit(data, dynamicParameters || []))}
    >
      <FieldGroup>
        <Label htmlFor="provider">
          Fornecedor <RequiredTag>Obrigatório</RequiredTag>
        </Label>
        <Select
          id="provider"
          {...register("provider")}
          disabled={isLoadingProviders || isSubmitting || !!initialData}
          style={providersError ? { borderColor: "#EF4444" } : {}}
        >
          <option value="">
            {isLoadingProviders
              ? "Carregando fornecedores..."
              : providersError
                ? "Erro ao carregar fornecedores"
                : "Selecione o fornecedor"}
          </option>
          {providers?.map((provider) => (
            <option key={provider.uuid} value={provider.uuid}>
              {provider.name}
            </option>
          ))}
        </Select>
        {providersError && (
          <ErrorMessage>
            <Alert variant="error">
              Instabilidade na API. Tente novamente mais tarde.
            </Alert>
          </ErrorMessage>
        )}
        {errors.provider && (
          <ErrorMessage>
            <Alert variant="error">{errors.provider.message}</Alert>
          </ErrorMessage>
        )}
      </FieldGroup>

      <FieldGroup>
        <Label htmlFor="name">
          Nome da credencial <RequiredTag>Obrigatório</RequiredTag>
        </Label>
        <Input
          id="name"
          type="text"
          placeholder="Ex: Minha Credencial Wooba"
          {...register("name")}
          disabled={isSubmitting}
        />
        {errors.name && (
          <ErrorMessage>
            <Alert variant="error">{errors.name.message}</Alert>
          </ErrorMessage>
        )}
      </FieldGroup>

      <FieldGroup>
        <Label htmlFor="serviceType">
          Tipo de serviço <RequiredTag>Obrigatório</RequiredTag>
        </Label>
        <Select
          id="serviceType"
          {...register("serviceType")}
          disabled={isSubmitting}
        >
          <option value="">Selecione o tipo de serviço</option>
          <option value="airway">Voo</option>
          <option value="hotel">Hotel</option>
          <option value="road">Rodoviário</option>
          <option value="vehicle">Aluguel de Carros</option>
        </Select>
        {errors.serviceType && (
          <ErrorMessage>
            <Alert variant="error">{errors.serviceType.message}</Alert>
          </ErrorMessage>
        )}
      </FieldGroup>

      {isLoadingParams && (
        <div style={{ marginTop: "12px" }}>
          <Alert variant="info">Carregando campos do fornecedor...</Alert>
        </div>
      )}

      {dynamicParameters?.map((param) => (
        <FieldGroup key={param.credential_parameter_uuid}>
          <Label htmlFor={param.credential_parameter_uuid}>
            {param.name}{" "}
            {param.required && <RequiredTag>Obrigatório</RequiredTag>}
          </Label>
          <Input
            id={param.credential_parameter_uuid}
            type={param.type === "password" ? "password" : "text"}
            placeholder={
              param.placeholder ||
              (param.name ? `Digite ${param.name.toLowerCase()}` : "")
            }
            {...register(
              `dynamicFields.${param.credential_parameter_uuid}` as Path<CredentialFormValues>,
            )}
            disabled={isSubmitting}
          />
          {getDynamicFieldError(
            dynamicFieldErrors,
            param.credential_parameter_uuid,
          ) && (
            <ErrorMessage>
              <Alert variant="error">
                {getDynamicFieldError(
                  dynamicFieldErrors,
                  param.credential_parameter_uuid,
                )}
              </Alert>
            </ErrorMessage>
          )}
        </FieldGroup>
      ))}

      <ActionsContainer>
        <Button
          type="button"
          variant="secondary"
          onClick={onCancel}
          disabled={isSubmitting}
        >
          Cancelar
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Salvando..." : submitLabel}
        </Button>
      </ActionsContainer>
    </FormContainer>
  );
};
