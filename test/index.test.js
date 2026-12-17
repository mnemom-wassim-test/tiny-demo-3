import { test } from "node:test";
import assert from "node:assert/strict";
import { capitalize, squish, slugify } from "../src/index.js";

test("capitalize", () => {
  assert.equal(capitalize("hello"), "Hello");
  assert.equal(capitalize(""), "");
});

test("squish", () => {
  assert.equal(squish("  a   b \n c "), "a b c");
});

test("slugify", () => {
  assert.equal(slugify("Hello, World!"), "hello-world");
  assert.equal(slugify("  a  b  "), "a-b");
  assert.equal(slugify(""), "");
  assert.equal(slugify("!!!"), "");
  assert.equal(slugify("Version 2.0"), "version-2-0");
});
