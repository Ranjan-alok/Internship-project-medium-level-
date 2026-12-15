import test from "node:test";
import assert from "node:assert/strict";
import { escapeHTML, formatDate } from "../src/js/ui.js";
test("escapes HTML special characters",()=>assert.equal(escapeHTML(`<img src="x" onerror='x'>`),"&lt;img src=&quot;x&quot; onerror=&#39;x&#39;&gt;"));
test("formats ISO date without timezone drift",()=>assert.equal(formatDate("2026-12-15"),"15 Dec"));
test("converts non-string values safely",()=>assert.equal(escapeHTML(42),"42"));
