"use client";

import { StorefrontMetadata } from "@/schema/puck";
import { toaster } from "@/components/ui/toaster";
import { useBusiness } from "@/hooks/business";
import { useAddUIConfig } from "@/hooks/uiConfig";
import { puckConfig } from "@/puck.config";
import { errorToastOptions } from "@/utilities/errorToastOptions";
import { Data, Puck } from "@puckeditor/core";
import { EmotionIframe } from "./EmotionIframe";

interface Props {
  initialData: Partial<Data>;
  businessId: string | undefined;
}

export function PuckEditor({ businessId, initialData }: Props) {
  const { trigger } = useAddUIConfig(businessId);
  const { data: business } = useBusiness(businessId);

  // Business details read by header components (e.g. the logo) via `puck.metadata`
  const metadata: StorefrontMetadata = {
    business: business
      ? { id: business.id, name: business.name, logo: business.logo }
      : undefined,
  };

  const onPublish = async (page: Data) => {
    const promise = toaster.promise(trigger({ page }), {
      loading: {
        title: "Creating storefront...",
        description: "Please wait",
      },
      success: {
        title: "Creation successful",
        description: "Storefront has been created",
      },
      error: errorToastOptions,
    });
    if (!promise) return;
    try {
      await promise.unwrap();
    } catch {} // Error displayed by toaster
  };

  // Render Emotion styles into the preview iframe; Puck can't mirror them in production.
  return (
    <Puck
      config={puckConfig}
      data={initialData}
      metadata={metadata}
      onPublish={onPublish}
      overrides={{ iframe: EmotionIframe }}
    />
  );
}
