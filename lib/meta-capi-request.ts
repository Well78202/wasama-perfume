export type MetaPurchaseItem = {
  id: string;
  quantity: number;
  item_price: number;
};

export type MetaPurchaseEvent = {
  eventId: string;
  eventTime: number;
  eventSourceUrl: string;
  clientUserAgent: string;
  value: number;
  contents: MetaPurchaseItem[];
};

export class MetaCapiRequestError extends Error {
  readonly code: string;
  readonly retryable: boolean;

  constructor(
    code: string,
    retryable: boolean,
  ) {
    super(code);
    this.name = "MetaCapiRequestError";
    this.code = code;
    this.retryable = retryable;
  }
}

type FetchLike = typeof fetch;
type MetaEnvironment = {
  META_ACCESS_TOKEN?: string;
  NEXT_PUBLIC_META_PIXEL_ID?: string;
};

const GRAPH_API_VERSION = "v27.0";

export async function postMetaPurchaseEvent(
  event: MetaPurchaseEvent,
  fetcher: FetchLike = fetch,
  environment: MetaEnvironment = {
    META_ACCESS_TOKEN: process.env.META_ACCESS_TOKEN,
    NEXT_PUBLIC_META_PIXEL_ID: process.env.NEXT_PUBLIC_META_PIXEL_ID,
  },
): Promise<void> {
  const pixelId = environment.NEXT_PUBLIC_META_PIXEL_ID?.trim();
  const accessToken = environment.META_ACCESS_TOKEN?.trim();

  if (!pixelId || !accessToken) {
    throw new MetaCapiRequestError("meta_configuration_missing", true);
  }

  const body = new URLSearchParams({
    access_token: accessToken,
    data: JSON.stringify([
      {
        event_name: "Purchase",
        event_time: event.eventTime,
        event_id: event.eventId,
        action_source: "website",
        event_source_url: event.eventSourceUrl,
        user_data: {
          client_user_agent: event.clientUserAgent,
        },
        custom_data: {
          currency: "EGP",
          value: event.value,
          content_type: "product",
          content_ids: event.contents.map((item) => item.id),
          contents: event.contents,
        },
      },
    ]),
  });

  let response: Response;
  try {
    response = await fetcher(
      `https://graph.facebook.com/${GRAPH_API_VERSION}/${encodeURIComponent(pixelId)}/events`,
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
        signal: AbortSignal.timeout(10_000),
        cache: "no-store",
      },
    );
  } catch {
    throw new MetaCapiRequestError("meta_network_error", true);
  }

  if (!response.ok) {
    const retryable = response.status === 408 || response.status === 429 || response.status >= 500;
    throw new MetaCapiRequestError(`meta_http_${response.status}`, retryable);
  }

  let result: { events_received?: unknown };
  try {
    result = (await response.json()) as { events_received?: unknown };
  } catch {
    throw new MetaCapiRequestError("meta_invalid_response", true);
  }

  if (result.events_received !== 1) {
    throw new MetaCapiRequestError("meta_event_not_accepted", true);
  }
}
