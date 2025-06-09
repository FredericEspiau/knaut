import { HttpClient, type HttpClientError } from "@effect/platform";
import { Effect } from "effect";

type Download = (
  url: string,
) => Effect.Effect<
  Buffer<ArrayBuffer>,
  HttpClientError.HttpClientError,
  HttpClient.HttpClient
>;

export const download: Download = (url) =>
  Effect.gen(function* () {
    const response = yield* HttpClient.get(url);
    const buffer = yield* response.arrayBuffer;
    return Buffer.from(new Uint8Array(buffer));
  });
