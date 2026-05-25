// Eleventy config — TypeScript.
// See https://www.11ty.dev/docs/languages/typescript/
import type { UserConfig } from "@11ty/eleventy";

import { bundle } from "lightningcss";
import path from "node:path";

export default function (eleventyConfig: UserConfig) {
  // Static assets — copied as-is to the output.
  eleventyConfig.addPassthroughCopy({ "src/_data/site.json": "content.json" });

  eleventyConfig.addTemplateFormats("css");
  eleventyConfig.addExtension("css", {
    outputFileExtension: "css",
    compile: async function (inputContent, inputPath) {
      let parsed = path.parse(inputPath);
      // Skip files or directories starting with "_"
      if (parsed.name.startsWith("_") || inputPath.includes("/_")) {
        return;
      }

      return async () => {
        let { code } = bundle({
          filename: inputPath,
          minify: true,
        });
        return code.toString();
      };
    },
  });

  // Nice-to-have filters used in templates.
  eleventyConfig.addFilter("safeJson", (value: unknown) =>
    JSON.stringify(value).replace(/</g, "\\u003c"),
  );

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data",
    },
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
    templateFormats: ["njk", "html", "md"],
  };
}
