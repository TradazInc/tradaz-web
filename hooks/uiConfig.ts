import { UI_CONFIG_KEY } from "@/data/cacheKeys";
import { apiClient, apiConfig } from "@/lib/apiClient";
import type { Page } from "@/schema/enums";
import { UpsertUIConfigInputData } from "@/schema/uiConfig";
import { cache } from "@/utilities/cacheKey";
import { scopeHeaders } from "@/utilities/scopeHeaders";
import useSWR from "swr";
import useSWRMutation from "swr/mutation";

export const useUIConfig = (organizationId: string | undefined) => {
  return useSWR(cache.scopedKey(UI_CONFIG_KEY, organizationId), () =>
    apiClient("@get/api/ui-configs", {
      headers: scopeHeaders(organizationId),
      ...apiConfig,
    }),
  );
};

export const useUpsertUIConfig = (organizationId: string | undefined) => {
  return useSWRMutation(
    cache.scopedKey(UI_CONFIG_KEY, organizationId),
    (key, { arg }: { arg: { key: Page; data: UpsertUIConfigInputData } }) =>
      apiClient("@put/api/ui-configs/pages/:key", {
        params: { key: arg.key },
        body: arg.data,
        headers: scopeHeaders(organizationId),
        ...apiConfig,
      }),
  );
};

export const useRemoveUIConfig = (organizationId: string | undefined) => {
  return useSWRMutation(cache.scopedKey(UI_CONFIG_KEY, organizationId), () =>
    apiClient("@delete/api/ui-configs", {
      headers: scopeHeaders(organizationId),
      ...apiConfig,
    }),
  );
};
