
import { useState } from "react";
import {
  CheckCircle2,
  XCircle,
  Download,
  ChevronLeft,
  ChevronRight,
  Search,
  ClipboardCheck,
} from "lucide-react";
import { exportCsv } from "../utils/exportCsv.js";

const PAGE_SIZE = 20;

function ResultCard({ result }) {
  const fields = [
    ["Entity", result.entity],
    ["Listing status", result.listingStatus],
    ["State", result.state],
    ["Incorporation year", result.year],
    ["Company type", result.companyType],
    ["Industry code", result.industryCode],
    ["Registration no.", result.registrationNumber],
  ];

  return (
    <article className="result-card">
      <div className="result-top">
        <div className="identifier-wrapper">
          <span className="line-number">
            LINE {result.lineNumber}
          </span>
          <h3>{result.identifier}</h3>
        </div>

        <span
          className={`status ${
            result.valid ? "valid" : "invalid"
          }`}
        >
          {result.valid ? (
            <CheckCircle2 size={15} />
          ) : (
            <XCircle size={15} />
          )}
          {result.valid ? "Valid format" : "Invalid"}
        </span>
      </div>

      {result.errors.length > 0 && (
        <div className="error-details">
          <strong>Validation issues</strong>
          <ul>
            {result.errors.map((error, index) => (
              <li key={index}>{error}</li>
            ))}
          </ul>
        </div>
      )}

      {result.valid && (
        <dl className="result-fields">
          {fields.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>
                {value ??
                  (result.entity === "LLP"
                    ? "Not encoded"
                    : "—")}
              </dd>
            </div>
          ))}
        </dl>
      )}

      {result.warnings.map((warning, index) => (
        <p className="warning" key={index}>
          {warning}
        </p>
      ))}
    </article>
  );
}

export default function Results({ results }) {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  if (results === null) {
    return (
      <section className="panel empty-state">
        <div className="empty-icon">
          <ClipboardCheck size={30} />
        </div>
        <h2>Your results will appear here</h2>
        <p>
          Enter corporate identifiers above and check
          them to see their decoded information.
        </p>
      </section>
    );
  }

  const validCount = results.filter((r) => r.valid).length;
  const invalidCount = results.length - validCount;

  const filtered = results.filter((r) => {
    const matchesFilter =
      filter === "all" ||
      (filter === "valid" && r.valid) ||
      (filter === "invalid" && !r.valid);

    return (
      matchesFilter &&
      r.identifier.includes(search.trim().toUpperCase())
    );
  });

  const totalPages = Math.max(
    1,
    Math.ceil(filtered.length / PAGE_SIZE)
  );

  const currentPage = Math.min(page, totalPages);

  const visible = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  return (
    <section className="results-section" aria-label="Results">
      <div className="results-heading">
        <div>
          <h2>Validation results</h2>
          <p className="muted">
            Review the decoded information and any issues.
          </p>
        </div>

        <button
          className="button secondary"
          onClick={() => exportCsv(results)}
        >
          <Download size={17} />
          Export CSV
        </button>
      </div>

      <div className="summary-grid" aria-live="polite">
        <div className="summary-card">
          <span>Total checked</span>
          <strong>{results.length.toLocaleString()}</strong>
        </div>

        <div className="summary-card">
          <span>Valid format</span>
          <strong className="green">
            {validCount.toLocaleString()}
          </strong>
        </div>

        <div className="summary-card">
          <span>Invalid</span>
          <strong className="red">
            {invalidCount.toLocaleString()}
          </strong>
        </div>
      </div>

      <div className="results-toolbar">
        <div className="filters">
          {["all", "valid", "invalid"].map((item) => (
            <button
              key={item}
              aria-pressed={filter === item}
              className={
                filter === item ? "filter active" : "filter"
              }
              onClick={() => {
                setFilter(item);
                setPage(1);
              }}
            >
              {item === "all"
                ? "All results"
                : item === "valid"
                  ? "Valid"
                  : "Invalid"}
            </button>
          ))}
        </div>

        <div className="search-box">
          <Search size={16} />
          <input
            aria-label="Search results"
            placeholder="Find identifier..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </div>
      </div>

      <div className="result-list">
        {visible.map((result) => (
          <ResultCard
            key={result.lineNumber}
            result={result}
          />
        ))}

        {visible.length === 0 && (
          <div className="panel empty-state">
            <h3>No matching results</h3>
            <p>Try another search or filter.</p>
          </div>
        )}
      </div>

      {filtered.length > 0 && (
        <div className="pagination">
          <span className="muted">
            Showing {(currentPage - 1) * PAGE_SIZE + 1}
            {"–"}
            {Math.min(
              currentPage * PAGE_SIZE,
              filtered.length
            )}{" "}
            of {filtered.length}
          </span>

          <div className="button-group">
            <button
              className="button secondary"
              aria-label="Previous page"
              disabled={currentPage === 1}
              onClick={() => setPage(currentPage - 1)}
            >
              <ChevronLeft size={18} />
            </button>

            <span className="muted">
              {currentPage} / {totalPages}
            </span>

            <button
              className="button secondary"
              aria-label="Next page"
              disabled={currentPage === totalPages}
              onClick={() => setPage(currentPage + 1)}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
