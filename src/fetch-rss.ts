import type { HttpClientError } from "@effect/platform/HttpClientError";

import { FetchHttpClient, HttpClient } from "@effect/platform";
import { Effect } from "effect";

const RSS_FEED_URL = "https://radiofrance-podcast.net/podcast09/rss_10206.xml";

type FetchRSS = Effect.Effect<string, HttpClientError>;

export const fetchRss = (): FetchRSS =>
  Effect.gen(function* () {
    const response = yield* HttpClient.get(RSS_FEED_URL).pipe(
      Effect.provide(FetchHttpClient.layer),
    );
    return yield* response.text;
  });
