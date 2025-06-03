import { Parser } from "htmlparser2";

type Parser = (content: string) => Array<string>;

export const parser: Parser = (content) => {
  const urls: Array<string> = [];
  const parser = new Parser({
    onopentag(name, attribs) {
      if (name === "enclosure" && attribs.url) {
        urls.push(attribs.url);
      }
    },
  });

  parser.write(content);
  parser.end();
  return urls;
};
