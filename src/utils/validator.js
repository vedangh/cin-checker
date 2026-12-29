
import {
    STATE_CODES,
    COMPANY_TYPES,
    LISTING_STATUS,
  } from "../data/cinCodes.js";
  
  const CURRENT_YEAR = new Date().getFullYear();
  
  function createResult(raw, identifier, entity) {
    return {
      raw,
      identifier,
      entity,
      valid: false,
      listingStatus: null,
      state: null,
      year: null,
      companyType: null,
      industryCode: null,
      registrationNumber: null,
      errors: [],
      warnings: [],
    };
  }
  
  /**
   * Validate a CIN by checking each of its six segments.
   */
  export function validateCIN(identifier, raw = identifier) {
    const result = createResult(raw, identifier, "Company");
  
    if (identifier.length !== 21) {
      result.errors.push(
        `CIN must contain exactly 21 characters. Found ${identifier.length}.`
      );
      return result;
    }
  
    const listing = identifier.slice(0, 1);
    const industry = identifier.slice(1, 6);
    const state = identifier.slice(6, 8);
    const year = identifier.slice(8, 12);
    const type = identifier.slice(12, 15);
    const registration = identifier.slice(15, 21);
  
    // 1. Listing status
    if (!Object.hasOwn(LISTING_STATUS, listing)) {
      result.errors.push(
        `Invalid listing code "${listing}". Expected L or U.`
      );
    } else {
      result.listingStatus = LISTING_STATUS[listing];
    }
  
    // 2. Industry code
    if (!/^[0-9]{5}$/.test(industry)) {
      result.errors.push(
        `Industry code "${industry}" must contain 5 digits.`
      );
    } else {
      result.industryCode = industry;
    }
  
    // 3. State code
    if (!Object.hasOwn(STATE_CODES, state)) {
      result.errors.push(
        `Unrecognized state code "${state}".`
      );
    } else {
      result.state = STATE_CODES[state];
    }
  
    // 4. Incorporation year
    if (!/^[0-9]{4}$/.test(year)) {
      result.errors.push(
        `Incorporation year "${year}" must contain 4 digits.`
      );
    } else if (Number(year) === 0) {
      result.errors.push(
        "Incorporation year cannot be 0000."
      );
    } else if (Number(year) > CURRENT_YEAR) {
      result.errors.push(
        `Incorporation year ${year} cannot be in the future.`
      );
    } else {
      result.year = Number(year);
  
      if (result.year < 1850) {
        result.warnings.push(
          "Unusually early incorporation year. Verify against MCA records."
        );
      }
    }
  
    // 5. Company type
    if (!Object.hasOwn(COMPANY_TYPES, type)) {
      result.errors.push(
        `Unrecognized company type code "${type}".`
      );
    } else {
        result.companyType = COMPANY_TYPES[type];

        if (type === "FLC") {
          result.warnings.push(
            "Government references differ on the meaning of FLC. Verify the company classification against MCA records."
          );
        }
    }
  
    // 6. Registration number
    if (!/^[0-9]{6}$/.test(registration)) {
      result.errors.push(
        `Registration number "${registration}" must contain 6 digits.`
      );
    } else {
      result.registrationNumber = registration;
    }
  
    result.valid = result.errors.length === 0;
  
    return result;
  }
  
  /**
   * Validate an LLP Identification Number.
   */
  export function validateLLPIN(identifier, raw = identifier) {
    const result = createResult(raw, identifier, "LLP");
  
    result.companyType = "Limited Liability Partnership";
    result.listingStatus = "Not applicable";
  
    if (identifier.length !== 8) {
      result.errors.push(
        `LLPIN must contain 8 characters including the hyphen. Found ${identifier.length}.`
      );
    }
  
    if (!/^[A-Z]{3}$/.test(identifier.slice(0, 3))) {
      result.errors.push(
        "LLPIN must begin with 3 English letters."
      );
    }
  
    if (identifier[3] !== "-") {
      result.errors.push(
        "LLPIN must contain a hyphen at position 4."
      );
    }
  
    if (!/^[0-9]{4}$/.test(identifier.slice(4))) {
      result.errors.push(
        "LLPIN must end with exactly 4 digits."
      );
    }
  
    result.valid = result.errors.length === 0;
  
    return result;
  }
  
  /**
   * Normalize input and identify its likely format.
   */
  export function validateIdentifier(raw) {
    const identifier = raw.trim().toUpperCase();
  
    if (!identifier) {
      const result = createResult(
        raw,
        identifier,
        "Unknown"
      );
  
      result.errors.push("No identifier provided.");
  
      return result;
    }
  
    // Recognize exact-length CINs and malformed CIN candidates.
    if (
      identifier.length === 21 ||
      /^[A-Z][0-9]{5}/.test(identifier)
    ) {
      return validateCIN(identifier, raw);
    }
  
    // Recognize LLPIN-like inputs, including malformed ones.
    // Do not classify arbitrary eight-character strings as LLPs.
    if (
      /^[A-Z]{3}[-0-9]/.test(identifier) ||
      /^[A-Z]{1,4}-/.test(identifier) ||
      /^[A-Z0-9]{3}-[A-Z0-9]*$/.test(identifier)
    ) {
      return validateLLPIN(identifier, raw);
    }
  
    // Input does not resemble either supported identifier.
    const result = createResult(
      raw,
      identifier,
      "Unknown"
    );
  
    result.errors.push(
      "Unrecognized identifier. Enter a 21-character CIN or an LLPIN in AAA-1234 format."
    );
  
    return result;
  }
  
  /**
   * Process multiline input while preserving line numbers
   * and duplicate entries.
   */
  export function validateBatch(input) {
    return input
      .split(/\r\n|\n|\r/)
      .map((raw, index) => ({
        raw,
        lineNumber: index + 1,
      }))
      .filter(({ raw }) => raw.trim() !== "")
      .map(({ raw, lineNumber }) => ({
        ...validateIdentifier(raw),
        lineNumber,
      }));
  }
  