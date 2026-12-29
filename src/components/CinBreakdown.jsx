
const segments = [
    { code: "L", label: "Listing", color: "blue" },
    { code: "17110", label: "Industry", color: "teal" },
    { code: "MH", label: "State", color: "purple" },
    { code: "1973", label: "Year", color: "amber" },
    { code: "PLC", label: "Type", color: "pink" },
    { code: "019786", label: "Registration", color: "slate" },
  ];
  
  export default function CinBreakdown() {
    return (
      <section className="panel breakdown-panel">
        <div className="eyebrow">UNDERSTANDING IDENTIFIERS</div>
  
        <h2>What's inside a CIN?</h2>
  
        <p className="muted">
          A Corporate Identity Number contains 21
          characters across six meaningful segments.
        </p>
  
        <div className="cin-segments">
          {segments.map((segment) => (
            <div
              className="segment"
              key={segment.label}
            >
              <span className={`segment-code ${segment.color}`}>
                {segment.code}
              </span>
              <span className="segment-label">
                {segment.label}
              </span>
            </div>
          ))}
        </div>
  
        <div className="llpin-explanation">
          <strong>What about LLPINs?</strong>
          <code>AAA-1234</code>
          <p className="muted">
            LLPINs identify Limited Liability Partnerships.
            Their state and incorporation year cannot be
            determined from the identifier alone.
          </p>
        </div>
      </section>
    );
  }
  