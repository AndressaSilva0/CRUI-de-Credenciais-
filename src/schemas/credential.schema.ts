import * as yup from "yup";

const REQUIRED_TEXT = "Campo obrigatório";

function buildDynamicFieldsValidation(value: unknown) {
  if (!value) return yup.object();

  const fieldNames = Object.keys(value as Record<string, unknown>);
  const requiredStringFields = Object.fromEntries(
    fieldNames.map((fieldName) => [
      fieldName,
      yup.string().required(REQUIRED_TEXT),
    ]),
  );

  return yup.object(requiredStringFields);
}

export const credentialSchema = yup
  .object({
    provider: yup.string().required("Fornecedor é obrigatório"),
    name: yup.string().required("Nome da credencial é obrigatório"),
    serviceType: yup.string().required("Tipo de serviço é obrigatório"),
    dynamicFields: yup.lazy(buildDynamicFieldsValidation),
  })
  .required();

export type CredentialFormValues = yup.InferType<typeof credentialSchema>;
