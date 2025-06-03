import type { HttpClientError } from "@effect/platform/HttpClientError";

import { FetchHttpClient, HttpClient } from "@effect/platform";
import { Effect } from "effect";

type Download = (
  url: string,
) => Effect.Effect<Buffer<ArrayBuffer>, HttpClientError>;

export const download: Download = (url) =>
  Effect.gen(function* () {
    const response = yield* HttpClient.get(url).pipe(
      Effect.provide(FetchHttpClient.layer),
    );
    const buffer = yield* response.arrayBuffer;
    return Buffer.from(new Uint8Array(buffer));
  });
