// Run with Node 22.7+ from the repository root: node --test tools/test_search.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { createSearch } from "../search/search.js";

const records = JSON.parse(readFileSync(new URL("../search/articles.json", import.meta.url), "utf8"));
const search = createSearch(records);

test("every edition is searchable by heading, description and location or genre", () => {
  assert.ok(records.length > 0);
  assert.equal(new Set(records.map(row => row.url)).size, records.length);
  assert.deepEqual(search("   "), records);
  for (const row of records) {
    for (const field of ["title", "description", "label"]) {
      assert.ok(row[field].trim());
      assert.ok(search(row[field], row.lang).includes(row), row.url + " " + field);
    }
  }
});

// These all refer to the same travel diary. The Chinese query occurs only in its location line.
for (const [code, prefix, query] of [
  ["hi", "", "कुपुआसू"],
  ["ja", "/ja", "ミニキッチン"],
  ["ko", "/ko", "장보기"],
  ["zh-Hans", "/zh", "戈亚斯州"],
  ["yue-Hant", "/yue", "喺南美"]
]) {
  test(code + " finds " + query + " and excludes other editions", () => {
    const url = prefix + "/journal/digital-nomad-life-goiania-brazil.html";
    assert.ok(search(query, code).some(row => row.url === url));
    assert.deepEqual(search("", code), records.filter(row => row.lang === code));
  });
}

test("shared place names respect filters, including directory-style posts", () => {
  for (const code of ["ja", "zh-Hans", "yue-Hant"]) {
    const results = search("香港", code);
    assert.ok(results.some(row => row.url.endsWith("/posts/two-cities-two-rhythms-hong-kong-goiania/")));
    assert.ok(results.every(row => row.lang === code));
  }
  assert.deepEqual(search("ミニキッチン", "ko"), []);
});

test("mixed fields, script normalization, accents and URL-only terms", () => {
  assert.ok(search("  ブラジル  ﾐﾆｷｯﾁﾝ ", "ja").length > 0);
  assert.ok(search("고이아니아".normalize("NFD"), "ko").length > 0);
  assert.ok(search("Goiania").length > 0);
  assert.deepEqual(search("GOIÂNIA"), search("goiania"));
  assert.deepEqual(search("digital-nomad-life"), []);
  assert.deepEqual(search("<script>alert(1)</script>"), []);
});
