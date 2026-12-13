"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// plugins/books/index.ts
var index_exports = {};
__export(index_exports, {
  default: () => index_default
});
module.exports = __toCommonJS(index_exports);
var import_node_crypto = require("node:crypto");
var import_promises = require("node:fs/promises");
var import_node_path = require("node:path");
var root = process.env.RAVEN_BOOKS;
var pageSize = 40;
var idFor = (name) => (0, import_node_crypto.createHash)("sha256").update(name).digest("hex");
async function files() {
  const entries = await (0, import_promises.readdir)(root, { withFileTypes: true });
  return entries.filter((e) => e.isFile() && !e.name.startsWith(".") && /\.(md|txt)$/i.test(e.name)).map((e) => e.name).sort((a, b) => a.localeCompare(b, "zh", { numeric: true }));
}
async function sections(book) {
  const file = (await files()).find((name) => idFor(name) === book);
  if (!file) throw new Error("Book not found");
  const handle = await (0, import_promises.open)((0, import_node_path.join)(root, file), "r");
  try {
    const stat = await handle.stat();
    if (!stat.isFile() || stat.size > 4e6) throw new Error("Invalid file size");
    const text = new TextDecoder("utf-8", { fatal: true }).decode(await handle.readFile());
    return text.replace(/\r\n?/g, "\n").split(/(?=^## |^第[一二三四五六七八九十百千零〇两0-9]+[章回卷节])/mu).map((s) => s.trim()).filter(Boolean).map((body, index) => {
      const heading = body.split("\n", 1)[0].replace(/^#+\s*/, "");
      const title = heading.length <= 70 ? heading : "\u6B63\u6587";
      return { id: String(index), title, body };
    });
  } finally {
    await handle.close();
  }
}
var index_default = {
  manifest: { id: "books", version: "1.0.1", name: "\u81EA\u6258\u7BA1\u4E66\u67B6", kind: "novel", api: 1 },
  async check() {
    await files();
  },
  async feed({ page }) {
    const names = await files();
    const books = names.slice((page - 1) * pageSize, page * pageSize).map((name) => ({
      id: idFor(name),
      title: name.slice(0, name.lastIndexOf(".")),
      author: ""
    }));
    return { books, more: names.length > page * pageSize };
  },
  async chapters({ book }) {
    return (await sections(book)).map(({ id, title }) => ({ id, title }));
  },
  async read({ book, chapter }) {
    const section = (await sections(book)).find((s) => s.id === chapter);
    if (!section) throw new Error("Chapter not found");
    return section.body;
  }
};
