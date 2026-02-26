import React from "react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useProviderParameters } from "./useProviderParameters";
import * as api from "../services/api";

function createTestQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });
}

function createWrapper(queryClient: QueryClient) {
  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}

describe("useProviderParameters", () => {
  let queryClient: QueryClient;

  beforeEach(() => {
    queryClient = createTestQueryClient();
    vi.restoreAllMocks();
  });

  it("should return null if no providerUuid is provided", () => {
    const wrapper = createWrapper(queryClient);
    const { result } = renderHook(() => useProviderParameters(), { wrapper });
    expect(result.current.data).toBeUndefined();
  });

  it("should fetch and parse parameters correctly", async () => {
    const mockApiResponse = {
      service_types: ["hotel"],
      parameters: [
        {
          uuid: "123",
          title: "API Key",
          description: "Internal API Key",
          input_type: "string",
          required: true,
        },
      ],
    };

    const fetchSpy = vi
      .spyOn(api, "fetchProviderParameters")
      .mockResolvedValue(mockApiResponse);

    const wrapper = createWrapper(queryClient);
    const { result } = renderHook(
      () => useProviderParameters("provider-uuid"),
      { wrapper },
    );

    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(result.current.data).toHaveLength(1);
    expect(result.current.data![0].name).toBe("API Key");
    expect(fetchSpy).toHaveBeenCalledWith("provider-uuid");
  });

  it("should return empty array when api parameters field is not an array", async () => {
    const mockApiResponseWithInvalidParameters = {
      service_types: ["hotel"],
      parameters: "invalid-value",
    };

    vi.spyOn(api, "fetchProviderParameters").mockResolvedValue(
      mockApiResponseWithInvalidParameters as unknown as ReturnType<
        typeof api.fetchProviderParameters
      > extends Promise<infer T>
        ? T
        : never,
    );

    const wrapper = createWrapper(queryClient);
    const { result } = renderHook(
      () => useProviderParameters("provider-uuid"),
      { wrapper },
    );

    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(result.current.data).toEqual([]);
  });

  it("should parse parameters when api returns them as a JSON string", async () => {
    const mockApiResponseWithJsonStringParameters = {
      service_types: ["hotel"],
      parameters: JSON.stringify([
        {
          uuid: "abc-123",
          title: "Client Secret",
          description: "OAuth client secret",
          input_type: "password",
          required: true,
        },
      ]),
    };

    vi.spyOn(api, "fetchProviderParameters").mockResolvedValue(
      mockApiResponseWithJsonStringParameters as unknown as ReturnType<
        typeof api.fetchProviderParameters
      > extends Promise<infer T>
        ? T
        : never,
    );

    const wrapper = createWrapper(queryClient);
    const { result } = renderHook(
      () => useProviderParameters("provider-uuid"),
      { wrapper },
    );

    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(result.current.data).toHaveLength(1);
    expect(result.current.data![0].name).toBe("Client Secret");
    expect(result.current.data![0].type).toBe("password");
  });
});
