import test from "node:test";
import assert from "node:assert/strict";
import { getPageNumbers } from "../utils/paginationUtils.js";

test("returns all page numbers when there are only three pages", () => {
  const actual = getPageNumbers(1, 3);
  const expected = [1, 2, 3];

  assert.deepStrictEqual(actual, expected);
});

test("returns correct pagination for the first page", () => {
  const actual = getPageNumbers(1, 50);
  const expected = [1, 2, 3, "...", 50];

  assert.deepStrictEqual(actual, expected);
});

test("returns correct pagination for the middle pages", () => {
  const actual = getPageNumbers(25, 50);
  const expected = [1, "...", 23, 24, 25, 26, 27, "...", 50];

  assert.deepStrictEqual(actual, expected);
});

test("returns correct pagination for the last page", () => {
  const actual = getPageNumbers(50, 50);
  const expected = [1, "...", 48, 49, 50];

  assert.deepStrictEqual(actual, expected);
});

test("returns correct pagination for a single page", () => {
  const actual = getPageNumbers(1, 1);
  const expected = [1];

  assert.deepStrictEqual(actual, expected);
});

test("returns correct pagination for zero pages", () => {
  const actual = getPageNumbers(1, 0);
  const expected = [];

  assert.deepStrictEqual(actual, expected);
});
