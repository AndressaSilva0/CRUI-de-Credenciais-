import { useQuery } from "@tanstack/react-query";
import { fetchProviderParameters } from "../services/api";

export interface DynamicParameter {
  credential_parameter_uuid: string;
  name: string;
  description: string;
  placeholder: string;
  type: string;
  required: boolean;
}

function toFormParameter(apiParameter: {
  uuid: string;
  title: string;
  description: string;
  input_type: string;
  required: boolean;
}): DynamicParameter {
  return {
    credential_parameter_uuid: apiParameter.uuid,
    name: apiParameter.title,
    description: apiParameter.description ?? "",
    placeholder: "",
    type: apiParameter.input_type ?? "text",
    required: apiParameter.required ?? false,
  };
}

function parseParameters(
  rawParameters: unknown,
): {
  uuid: string;
  title: string;
  description: string;
  input_type: string;
  required: boolean;
}[] {
  if (Array.isArray(rawParameters)) {
    return rawParameters;
  }

  if (typeof rawParameters === "string") {
    try {
      const parsed = JSON.parse(rawParameters);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  return [];
}

export function useProviderParameters(providerUuid?: string) {
  return useQuery({
    queryKey: ["providerParameters", providerUuid],
    queryFn: async () => {
      if (!providerUuid) return null;

      const apiResponse = await fetchProviderParameters(providerUuid);
      const parameters = parseParameters(apiResponse.parameters);

      return parameters.map(toFormParameter);
    },
    enabled: !!providerUuid,
  });
}
