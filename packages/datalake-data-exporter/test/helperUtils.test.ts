import { describe, expect, it } from "vitest";

import {
  arrayToNdjson,
  getManifestBucketKey,
  getNdjsonBucketKey
} from "../src/utils/helperUtils.js";

describe("helperUtils", () => {
  describe("getNdjsonBucketKey", () => {
    it("should return the ndjson path with the run ID and padded counter", () => {
      const date = new Date(2026, 0, 2, 3, 4, 5);

      expect(getNdjsonBucketKey(date, "run-id", 12)).toBe(
        "data/signal/20260102/20260102_030405_run-id_00000012.ndjson"
      );
    });
  });

  describe("getManifestBucketKey", () => {
    it("should return the count path", () => {
      const date = new Date(2026, 0, 2, 3, 4, 5);

      expect(getManifestBucketKey(date)).toBe(
        "count/signal/20260102/20260102_030405.json"
      );
    });
  });

  describe("arrayToNdjson", () => {
    it("should return one JSON object per line", () => {
      expect(arrayToNdjson([{ a: 1 }, { b: 2 }])).toBe('{"a":1}\n{"b":2}\n');
    });
  });
});
