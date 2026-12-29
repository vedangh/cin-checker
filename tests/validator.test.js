
import { describe, it, expect } from "vitest";

import {
  validateIdentifier,
  validateBatch,
} from "../src/utils/validator.js";

describe("CIN validation", () => {
  it("decodes a listed public company", () => {
    const result = validateIdentifier(
      "L17110MH1973PLC019786"
    );

    expect(result.valid).toBe(true);
    expect(result.entity).toBe("Company");
    expect(result.listingStatus).toBe("Listed");
    expect(result.state).toBe("Maharashtra");
    expect(result.year).toBe(1973);
    expect(result.companyType).toBe("Public Limited Company");
    expect(result.registrationNumber).toBe("019786");
  });

  it("decodes an unlisted private company", () => {
    const result = validateIdentifier(
      "U72200KA2020PTC123456"
    );

    expect(result.valid).toBe(true);
    expect(result.listingStatus).toBe("Unlisted");
    expect(result.state).toBe("Karnataka");
  });

  it("normalizes lowercase and surrounding spaces", () => {
    const result = validateIdentifier(
      "  u72200mh2020ptc123456  "
    );

    expect(result.valid).toBe(true);
    expect(result.identifier).toBe(
      "U72200MH2020PTC123456"
    );
  });

  it("rejects an invalid listing code", () => {
    const result = validateIdentifier(
      "X72200MH2020PTC123456"
    );

    expect(result.valid).toBe(false);
    expect(result.errors.join(" ")).toContain("listing");
  });

  it("rejects an invalid state code", () => {
    const result = validateIdentifier(
      "U72200ZZ2020PTC123456"
    );

    expect(result.valid).toBe(false);
    expect(result.errors.join(" ")).toContain("state");
  });

  it("rejects an unknown company type", () => {
    const result = validateIdentifier(
      "U72200MH2020XYZ123456"
    );

    expect(result.valid).toBe(false);
    expect(result.errors.join(" ")).toContain("company type");
  });

  it("rejects a future incorporation year", () => {
    const future = new Date().getFullYear() + 1;
    const result = validateIdentifier(
      `U72200MH${future}PTC123456`
    );

    expect(result.valid).toBe(false);
  });

  it("rejects a short CIN", () => {
    expect(
      validateIdentifier("U72200MH2020PTC12345").valid
    ).toBe(false);
  });

  it("rejects non-numeric industry codes", () => {
    expect(
      validateIdentifier("U72A00MH2020PTC123456").valid
    ).toBe(false);
  });

  it("rejects non-numeric registration numbers", () => {
    expect(
      validateIdentifier("U72200MH2020PTC12345A").valid
    ).toBe(false);
  });

  it("reports multiple field errors", () => {
    const result = validateIdentifier(
      "X72200ZZ2099XYZ123456"
    );

    expect(result.valid).toBe(false);
    expect(result.errors.length).toBeGreaterThanOrEqual(3);
  });

  it("preserves leading zeros", () => {
    const result = validateIdentifier(
      "U01631KA2010PTC000123"
    );

    expect(result.industryCode).toBe("01631");
    expect(result.registrationNumber).toBe("000123");
  });
});

describe("LLPIN validation", () => {
  it("accepts a correctly formatted LLPIN", () => {
    const result = validateIdentifier("AAA-1234");

    expect(result.valid).toBe(true);
    expect(result.entity).toBe("LLP");
    expect(result.state).toBeNull();
    expect(result.year).toBeNull();
  });

  it("accepts lowercase LLPINs", () => {
    expect(validateIdentifier("abc-1234").valid).toBe(true);
  });

  it("rejects missing hyphens", () => {
    expect(validateIdentifier("AAA1234").valid).toBe(false);
  });

  it("rejects incorrect digit counts", () => {
    expect(validateIdentifier("AAA-123").valid).toBe(false);
  });

  it("rejects letters in the numeric segment", () => {
    expect(validateIdentifier("AAA-12AB").valid).toBe(false);
  });
});

describe("Batch validation", () => {
  it("returns no results for empty input", () => {
    expect(validateBatch(" \n \n")).toEqual([]);
  });

  it("handles mixed identifiers and blank lines", () => {
    const results = validateBatch(
      "L17110MH1973PLC019786\n\nAAA-1234\nINVALID"
    );

    expect(results).toHaveLength(3);
    expect(results.filter((r) => r.valid)).toHaveLength(2);
    expect(results[1].lineNumber).toBe(3);
  });

  it("preserves duplicate entries", () => {
    expect(
      validateBatch("AAA-1234\nAAA-1234")
    ).toHaveLength(2);
  });

  it("handles Windows line endings", () => {
    expect(
      validateBatch("AAA-1234\r\nBBB-5678")
    ).toHaveLength(2);
  });

  it("handles 5000 identifiers", () => {
    const input = Array(5000).fill("AAA-1234").join("\n");
    const results = validateBatch(input);

    expect(results).toHaveLength(5000);
    expect(results.every((r) => r.valid)).toBe(true);
  });
});

describe("Regression tests", () => {
    it("does not classify arbitrary digits as an LLP", () => {
      const result = validateIdentifier("12345678");
  
      expect(result.valid).toBe(false);
      expect(result.entity).toBe("Unknown");
    });
  
    it("does not classify random letters as an LLP", () => {
      const result = validateIdentifier("ABCDEFGH");
  
      expect(result.valid).toBe(false);
      expect(result.entity).toBe("Unknown");
    });
  
    it("recognizes Uttarakhand UR state code", () => {
      const result = validateIdentifier(
        "U72200UR2020PTC123456"
      );
  
      expect(result.valid).toBe(true);
      expect(result.state).toBe("Uttarakhand");
    });
  
    it("reports missing LLPIN hyphen", () => {
      const result = validateIdentifier("AAA1234");
  
      expect(result.valid).toBe(false);
      expect(result.errors.join(" ")).toContain("hyphen");
    });
  
    it("rejects internal whitespace", () => {
      expect(
        validateIdentifier("U72200MH 2020PTC123456").valid
      ).toBe(false);
    });
  });
  