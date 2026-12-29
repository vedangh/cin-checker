
export function exportCsv(results) {
    const headers = [
      "Line",
      "Identifier",
      "Validation",
      "Entity",
      "Listing Status",
      "State",
      "Incorporation Year",
      "Company Type",
      "Industry Code",
      "Registration Number",
      "Errors",
      "Warnings",
    ];
  
    function escapeCell(value) {
      let text = String(value ?? "");
  
      // Prevent spreadsheet formula injection.
      if (/^[\s]*[=+\-@]/.test(text)) {
        text = "'" + text;
      }
  
      return `"${text.replaceAll('"', '""')}"`;
    }
  
    const rows = results.map((r) => [
      r.lineNumber,
      r.identifier,
      r.valid ? "Valid format" : "Invalid",
      r.entity,
      r.listingStatus,
      r.state,
      r.year,
      r.companyType,
      r.industryCode,
      r.registrationNumber,
      r.errors.join("; "),
      r.warnings.join("; "),
    ]);
  
    const csv = [headers, ...rows]
      .map((row) => row.map(escapeCell).join(","))
      .join("\r\n");
  
    const blob = new Blob(["\uFEFF", csv], {
      type: "text/csv;charset=utf-8;",
    });
  
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
  
    link.href = url;
    link.download = "cin-checker-results.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
  
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  