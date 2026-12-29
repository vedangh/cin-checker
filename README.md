
# CIN Checker

A responsive, browser-based utility for validating and decoding Indian Corporate Identity Numbers (CINs) and Limited Liability Partnership Identification Numbers (LLPINs).

Built as a take-home project for the FileSure internship.

## Overview

CIN Checker helps chartered accountants, lawyers and business owners understand corporate identifiers without manually decoding their individual segments.

The application performs structural validation and provides precise explanations for invalid identifiers. It does not verify company existence or registration status against live MCA records.

## Features

- Bulk CIN and LLPIN validation
- Detailed field-level validation errors
- Listed and unlisted company classification
- State and incorporation year decoding
- Company type identification
- Automatic lowercase and whitespace normalization
- Validation summary dashboard
- Search and result filtering
- Paginated results
- CSV export with formula injection protection
- Responsive desktop and mobile interface
- Sample identifiers for first-time users
- Stale-result notification when input changes
- Client-side processing without a backend

## Technology Stack

| Technology | Purpose |
|---|---|
| React | Component-based user interface |
| Vite | Development and production build |
| JavaScript | Validation and business logic |
| CSS | Responsive styling |
| Lucide React | Interface icons |
| Vitest | Automated testing |
| ESLint | Code quality checks |

## Local Setup

Requirements: Node.js and npm.

Clone the repository:

    git clone https://github.com/vedangh/cin-checker.git
    cd cin-checker

Install dependencies:

    npm install

Start the development server:

    npm run dev

Run automated tests:

    npm test

Run code quality checks:

    npm run lint

Create a production build:

    npm run build

## System Architecture

    User Input
        |
        v
    Input Normalization
        |
        v
    Identifier Detection
        |
        +------ CIN Validator
        |
        +------ LLPIN Validator
        |
        +------ Unknown Identifier
        |
        v
    Structured Validation Results
        |
        v
    React Interface
        |
        +------ Summary
        +------ Search and Filters
        +------ Pagination
        +------ CSV Export

The validation engine is independent of the user interface.
Reference mappings are maintained separately from validation
logic, making the application easier to test and maintain.

## Project Structure

    cin-checker/
    ├── ai-chats/
    ├── public/
    ├── src/
    │   ├── components/
    │   │   ├── IdentifierInput.jsx
    │   │   ├── Results.jsx
    │   │   └── CinBreakdown.jsx
    │   ├── data/
    │   │   └── cinCodes.js
    │   ├── utils/
    │   │   ├── validator.js
    │   │   └── exportCsv.js
    │   ├── App.jsx
    │   ├── App.css
    │   ├── index.css
    │   └── main.jsx
    ├── tests/
    │   └── validator.test.js
    ├── index.html
    ├── package.json
    └── README.md

## CIN Format

Example: L17110MH1973PLC019786

| Segment | Example | Meaning |
|---|---|---|
| 1 | L | Listing status |
| 2–6 | 17110 | Industry classification code |
| 7–8 | MH | State code |
| 9–12 | 1973 | Incorporation year |
| 13–15 | PLC | Company type |
| 16–21 | 019786 | Registration number |

Each segment is validated individually to provide
specific and actionable error messages.

## LLPIN Format

Example: AAA-1234

An LLPIN consists of three letters, a hyphen and
four digits.

State and incorporation year are not encoded in
an LLPIN. Company listing status is not applicable.

## Design Decisions

### Client-side architecture

The validation rules are deterministic. A backend,
database or runtime AI API is unnecessary for the
scope of this project.

### Segment-based validation

Individual segment checks provide more useful
feedback than a single regular expression.

### Pagination

Only 20 results are rendered per page to keep
the interface manageable for large batches.

### Privacy

Identifier processing takes place in the browser.
The application does not intentionally transmit
or persist submitted identifiers.

### Transparent validation

A structurally valid identifier does not prove
that the corresponding company exists or is active.

## Testing

The automated test suite contains 27 test cases
covering:

- Valid CIN and LLPIN formats
- Listing status and state codes
- Company-type codes
- Invalid characters and lengths
- Future incorporation years
- Lowercase and whitespace normalization
- Missing LLPIN hyphens
- Duplicate identifiers
- Mixed multiline input
- Windows line endings
- Leading zeros
- Multiple validation errors
- Batch processing of 5,000 identifiers
- Regression tests for identifier detection

## AI-Assisted Development

ChatGPT was used throughout research, architecture
planning, implementation, debugging and testing.

During regression testing, the original identifier
detection logic incorrectly classified arbitrary
eight-character strings as LLP candidates.

Two regression tests exposed this weakness.
The detection logic was revised, and the complete
27-test suite subsequently passed.

The original AI conversation is included in the
ai-chats directory.

## Limitations

- Validation is structural, not live MCA verification.
- Industry codes are checked for numeric structure,
  not against a complete historical NIC database.
- State and company-type mappings may not cover
  every historical or newly introduced MCA code.
- Government references differ on certain company
  classifications, including FLC. The application
  displays a warning where appropriate.
- Identifier detection uses heuristics for malformed
  inputs.
- LLPINs do not encode state or incorporation year.

## Research References

- Ministry of Corporate Affairs:
  https://www.mca.gov.in/

- MCA metadata:
  https://www.mcacdm.nic.in/docs/metadata.pdf

- Government Annual Survey of Industries instruction manual:
  https://des.delhi.gov.in/sites/default/files/DES/generic_multiple_files/asi_instruction_manual_1.pdf

- FIU-IND FINGate reporting manual:
  https://fiuindia.gov.in/pdfs/quicklinks/User_Manual_Reports_FINGate_Portal.pdf

- Supplementary CIN state-code reference:
  https://learn.cspratik.com/docs/other-resources/state-codes-cin-format/

## Author

Vedang Hirave

GitHub: https://github.com/vedangh

Developed as part of the FileSure internship
take-home assessment.
