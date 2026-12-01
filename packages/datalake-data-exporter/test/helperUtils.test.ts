import { describe, expect, it } from "vitest";

import {
  arrayToNdjson,
  getCountBucketKey,
  getNdjsonBucketKey
} from "../src/utils/helperUtils.js";

describe("helperUtils", () => {
  describe("getNdjsonBucketKey", () => {
    it("should return the ndjson path with the run ID and padded counter", () => {
      const date = new Date("2026-01-02T03:04:05.000Z");

      expect(getNdjsonBucketKey(date, "run-id", 12)).toBe(
        "data/signal/20260102/20260102_030405_run-id_00000012.ndjson"
      );
    });
  });

  describe("getCountBucketKey", () => {
    it("should return the count path", () => {
      const date = new Date("2026-01-02T03:04:05.000Z");

      expect(getCountBucketKey(date)).toBe(
        "count/signal/20260102/20260102_030405.json"
      );
    });

    it("should use the UTC date across a timezone boundary", () => {
      const date = new Date("2026-01-02T00:30:00+02:00");

      expect(getCountBucketKey(date)).toBe(
        "count/signal/20260101/20260101_223000.json"
      );
    });
  });

  describe("arrayToNdjson", () => {
    it("should return one JSON object per line", () => {
      expect(arrayToNdjson([{ a: 1 }, { b: 2 }])).toBe('{"a":1}\n{"b":2}\n');
    });
  });
});
