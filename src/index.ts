import { FetchHttpClient, FileSystem } from "@effect/platform";
import { NodeContext } from "@effect/platform-node";
import { Effect, Layer } from "effect";

import { download } from "./download.js";
import { fetchRss } from "./fetch-rss.js";
import { parser } from "./parser.js";

const program = Effect.gen(function* () {
  const xml = yield* fetchRss();

  const urls = parser(xml);

  const firstMp3 = yield* download(urls[0]!);

  const fs = yield* FileSystem.FileSystem;

  yield* fs.writeFile("first.mp3", firstMp3);
}).pipe(
  Effect.provide(Layer.mergeAll(FetchHttpClient.layer, NodeContext.layer)),
);

void Effect.runPromise(program);
