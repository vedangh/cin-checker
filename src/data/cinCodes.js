
/**
 * CIN reference mappings.
 *
 * References:
 * - Government of India ASI Instruction Manual
 * - FIU-IND FINGate 2.0 Reports Manual, page 70
 * - Supplementary CIN state-code references
 *
 * These mappings support format validation,
 * not live MCA registration verification.
 */

export const STATE_CODES = Object.freeze({
    AN: "Andaman and Nicobar Islands",
    AP: "Andhra Pradesh",
    AR: "Arunachal Pradesh",
    AS: "Assam",
    BR: "Bihar",
    CH: "Chandigarh",
    CT: "Chhattisgarh",
    DN: "Dadra and Nagar Haveli",
    DD: "Daman and Diu",
    DL: "Delhi",
    GA: "Goa",
    GJ: "Gujarat",
    HR: "Haryana",
    HP: "Himachal Pradesh",
    JK: "Jammu and Kashmir",
    JH: "Jharkhand",
    KA: "Karnataka",
    KL: "Kerala",
    LD: "Lakshadweep",
    MP: "Madhya Pradesh",
    MH: "Maharashtra",
    MN: "Manipur",
    ML: "Meghalaya",
    MZ: "Mizoram",
    NL: "Nagaland",
    OR: "Odisha",
    PB: "Punjab",
    PY: "Puducherry",
    RJ: "Rajasthan",
    SK: "Sikkim",
    TN: "Tamil Nadu",
    TG: "Telangana",
    TR: "Tripura",
    UP: "Uttar Pradesh",
    UT: "Uttarakhand",
    UR: "Uttarakhand",
    WB: "West Bengal",
  });
  
  export const COMPANY_TYPES = Object.freeze({
    PLC: "Public Limited Company",
    PTC: "Private Limited Company",
    OPC: "One Person Company",
    NPL: "Non-profit Company (Section 8 / former Section 25)",
    GOI: "Government of India Company",
    SGC: "State Government Company",
    FLC: "FLC Company (classification requires verification)",
    FTC: "Private Limited Foreign Subsidiary / Foreign Company",
    ULL: "Public Unlimited Liability Company",
    ULT: "Private Unlimited Liability Company",
    GAP: "General Association - Public",
    GAT: "General Association - Private",
  });
  
  export const LISTING_STATUS = Object.freeze({
    L: "Listed",
    U: "Unlisted",
  });
  