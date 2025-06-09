import { HttpClient } from "@effect/platform";
import { Effect } from "effect";

export class Fetcher extends Effect.Service<Fetcher>()("Fetcher", {
  effect: Effect.gen(function* () {
    const httpClient = yield* HttpClient.HttpClient;

    return {
      downloadFile: (url: string) =>
        Effect.gen(function* () {
          const response = yield* httpClient.get(url);
          const buffer = yield* response.arrayBuffer;
          return Buffer.from(new Uint8Array(buffer));
        }),
    };
  }),
}) {}
