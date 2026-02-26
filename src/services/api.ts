export interface Provider {
  uuid: string;
  name: string;
  slug: string;
  logo: string;
  description: string;
  service_type: string;
  active: boolean;
  is_offline: boolean | null;
}

export interface CredentialParameter {
  uuid: string;
  title: string;
  description: string;
  input_type: string;
  required: boolean;
}

export interface CredentialValueResponse {
  uuid: string;
  name: string;
  value: string;
  parameter: CredentialParameter;
}

export interface Credential {
  credential_uuid: string;
  description: string | null;
  service_type: string | null;
  identifier: string | null;
  integration_code: string | null;
  provider: Provider;
  active: boolean;
  credential_values: CredentialValueResponse[];
}

export type ServiceType = "road" | "airway" | "hotel" | "vehicle";

export interface CredentialValue {
  uuid: string;
  value: string;
}

export interface UpdateCredential {
  description: string;
  service_type: ServiceType;
  identifier: string | null;
  integration_code: string | null;
  credentials: CredentialValue[];
}

export interface CreateCredential {
  description: string;
  service_type: ServiceType;
  identifier: string | null;
  integration_code: string | null;
  parameters: {
    credential_parameter_uuid: string;
    value: string;
  }[];
}

export interface ProviderParameters {
  service_types: string[];
  parameters: {
    uuid: string;
    title: string;
    description: string;
    input_type: string;
    required: boolean;
  }[];
}

interface ApiResponse<T> {
  data: T;
}

export interface LoginResponse {
  token: {
    type: string;
    value: string;
    created_at: string;
  };
  user: {
    uuid: string;
    name: string;
    email: string;
  };
}

export interface LoginCredentials {
  email: string;
  password: string;
  secret?: string | null;
}

const API_URL = import.meta.env.VITE_API_URL;

async function apiFetch(endpoint: string, options: RequestInit = {}) {
  const token = localStorage.getItem("token");

  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (response.status === 401) {
    localStorage.removeItem("token");
    console.warn("Token expirado ou inválido.");
  }

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || "Erro na requisição");
  }

  const contentType = response.headers.get("content-type");
  const contentLength = response.headers.get("content-length");
  if (
    response.status === 204 ||
    contentLength === "0" ||
    !contentType?.includes("application/json")
  ) {
    return null;
  }

  return response.json();
}

export async function login(
  credentials: LoginCredentials,
): Promise<LoginResponse> {
  const body = {
    ...credentials,
    secret: credentials.secret ?? null,
  };

  const response = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || "Falha no login");
  }

  const json: LoginResponse = await response.json();
  localStorage.setItem("token", json.token.value);
  return json;
}

export function logout() {
  localStorage.removeItem("token");
  window.location.reload();
}

export async function fetchProviders(): Promise<Provider[]> {
  const json: ApiResponse<Provider[]> = await apiFetch("/providers");
  return json.data;
}

export async function fetchCredentials(): Promise<Credential[]> {
  type PageResponse = { data: Credential[]; meta: { last_page: number } };

  const firstPage = (await apiFetch("/credentials")) as PageResponse;
  const allCredentials: Credential[] = [...(firstPage.data ?? [])];

  const lastPage = firstPage.meta?.last_page ?? 1;

  if (lastPage > 1) {
    const pageRequests = Array.from({ length: lastPage - 1 }, (_, i) =>
      apiFetch(`/credentials?page=${i + 2}`).then(
        (p) => (p as PageResponse).data ?? [],
      ),
    );
    const remainingPages = await Promise.all(pageRequests);
    remainingPages.forEach((page) => allCredentials.push(...page));
  }

  return allCredentials;
}

export async function fetchCredential(uuid: string): Promise<Credential> {
  return apiFetch(`/credentials/${uuid}`);
}

export async function updateCredential(
  uuid: string,
  data: UpdateCredential,
): Promise<Credential> {
  const body = { ...data, uuid };
  console.log(
    "[updateCredential] sending body:",
    JSON.stringify(body, null, 2),
  );
  const json = (await apiFetch(`/credentials`, {
    method: "PUT",
    body: JSON.stringify(body),
  })) as { data?: Credential } & Credential;
  console.log("[updateCredential] raw API response:", json);
  return json.data ?? json;
}

export async function createCredential(
  providerUuid: string,
  data: CreateCredential,
): Promise<Credential> {
  const json = (await apiFetch(`/credentials/providers/${providerUuid}`, {
    method: "POST",
    body: JSON.stringify(data),
  })) as { data?: Credential } & Credential;
  console.log("[createCredential] raw API response:", json);
  console.log("[createCredential] payload sent:", data);
  return json.data ?? json;
}

export async function activateCredential(uuid: string): Promise<void> {
  return apiFetch(`/credentials/${uuid}/active`, { method: "PATCH" });
}

export async function deactivateCredential(uuid: string): Promise<void> {
  return apiFetch(`/credentials/${uuid}/inactive`, { method: "PATCH" });
}

export async function fetchProviderParameters(
  providerUuid: string,
): Promise<ProviderParameters> {
  const json = (await apiFetch(
    `/credentials/providers/${providerUuid}/parameters`,
  )) as { data?: ProviderParameters } & ProviderParameters;
  return json.data ?? json;
}
