import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CONFIG } from "../config/api";

function Calendar() {
  const [records, setRecords] = useState([]);
  const [popupRecords, setPopupRecords] = useState([]);
  const [popupVisible, setPopupVisible] = useState(false);

  const [startMonth, setStartMonth] = useState(new Date());
  const [filter, setFilter] = useState("both");

  const navigate = useNavigate();

  // ---------------- Load Planned and Issue API ----------------
  useEffect(() => {
    async function loadData() {
      try {
        const plannedRes = await fetch(`${CONFIG.BASE_API_URL}api/planned`);
        const plannedData = await plannedRes.json();

        const issueRes = await fetch(`${CONFIG.BASE_API_URL}api/issues`);
        const issueData = await issueRes.json();

        const parsed = [];

        // PLANNED
        plannedData.forEach((r) => {
          if (r.startDate) {
            parsed.push({
              date: new Date(r.startDate),
              type: "planned",
              rowData: r,
            });
          }
        });

        // ISSUE
        issueData.forEach((r) => {
          if (r.issueStartTime) {
            parsed.push({
              date: new Date(r.issueStartTime),
              type: "issue",
              rowData: r,
            });
          }
        });

        setRecords(parsed);
      } catch (err) {
        console.error("Error loading APIs", err);
      }
    }

    loadData();
  }, []);

  const month1 = new Date(startMonth.getFullYear(), startMonth.getMonth(), 1);
  const month2 = new Date(startMonth.getFullYear(), startMonth.getMonth() + 1, 1);
  const month3 = new Date(startMonth.getFullYear(), startMonth.getMonth() + 2, 1);

  const slidePrev = () =>
    setStartMonth((s) => new Date(s.getFullYear(), s.getMonth() - 1, 1));

  const slideNext = () =>
    setStartMonth((s) => new Date(s.getFullYear(), s.getMonth() + 1, 1));

  // ---------------- Build Month Grid ----------------
  const buildMonth = (dateObj) => {
    const year = dateObj.getFullYear();
    const month = dateObj.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const cells = [];
    for (let i = 0; i < firstDay; i++) cells.push({ blank: true });

    for (let day = 1; day <= daysInMonth; day++) {
      const eventsToday = records.filter((e) => {
        const d = new Date(e.date);
        const matchDate =
          d.getFullYear() === year &&
          d.getMonth() === month &&
          d.getDate() === day;

        if (!matchDate) return false;

        if (filter === "planned") return e.type === "planned";
        if (filter === "issue") return e.type === "issue";

        return true; // both
      });

      const plannedCount = eventsToday.filter((e) => e.type === "planned").length;
      const issueCount = eventsToday.filter((e) => e.type === "issue").length;

      cells.push({
        day,
        events: eventsToday,
        plannedCount,
        issueCount,
      });
    }
    return cells;
  };

  const handleCellClick = (events) => {
    if (events.length > 0) {
      setPopupRecords(events);
      setPopupVisible(true);
    }
  };

  const getTooltip = (events) => {
    if (!events || events.length === 0) return "";
    let txt = "";
    events.forEach((e, i) => {
      txt += `${i + 1}. [${e.type}] ${e.rowData.summary || e.rowData.issueName || "No summary"}\n`;
    });
    return txt.trim();
  };

  const renderCell = (c, i) => {
    if (c.blank) return <div key={i} />;

    const hoverText = getTooltip(c.events);

    return (
      <div
        key={i}
        onClick={() => handleCellClick(c.events)}
        title={hoverText}
        style={{
          border: "1px solid #dcdcdc",
          borderRadius: 6,
          padding: 8,
          minHeight: 70,
          background: "#fff",
          cursor: c.events.length > 0 ? "pointer" : "default",
          display: "flex",
          flexDirection: "column",
          gap: 4,
        }}
      >
        <strong>{c.day}</strong>

        {(c.plannedCount > 0 || c.issueCount > 0) && (
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {c.plannedCount > 0 && (
              <span style={badgeStyle("#d6f2de", "#1a7f38")}>
                P-{c.plannedCount}
              </span>
            )}

            {c.issueCount > 0 && (
              <span style={badgeStyle("#ffe1df", "#c13a2c")}>
                I-{c.issueCount}
              </span>
            )}
          </div>
        )}
      </div>
    );
  };

  function badgeStyle(bg, color) {
    return {
      padding: "2px 6px",
      borderRadius: 12,
      fontSize: 11,
      fontWeight: "bold",
      background: bg,
      color: color,
    };
  }

  return (
    <div style={{ background: "#f5f6f8", minHeight: "100vh", padding: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap" }}>
        <h2>Planned / Issue Calendar</h2>

        <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
          {/* FILTER DROPDOWN */}
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            style={{
              padding: "10px 16px",
              borderRadius: 6,
              border: "1px solid #ccc",
              fontSize: 14,
              minWidth: 150,
            }}
          >
            <option value="both">All</option>
            <option value="planned">Planned Only</option>
            <option value="issue">Issue Only</option>
          </select>

          {/* PLANNED FORM BUTTON */}
          <button
            onClick={() => navigate("/planned")}
            style={{
              padding: "10px 16px",
              background: "#1976d2",
              color: "#fff",
              border: "none",
              borderRadius: 6,
              cursor: "pointer",
              fontSize: 14,
              minWidth: 150,
            }}
          >
            Planned Form
          </button>

          {/* ISSUE FORM BUTTON */}
          <button
            onClick={() => navigate("/issueForm")}
            style={{
              padding: "10px 16px",
              background: "#1976d2",
              color: "#fff",
              border: "none",
              borderRadius: 6,
              cursor: "pointer",
              fontSize: 14,
              minWidth: 150,
            }}
          >
            Issue Form
          </button>
        </div>
      </div>

      {/* MONTH NAVIGATION */}
      <div style={{ marginTop: 20, display: "flex", justifyContent: "space-between" }}>
        <button onClick={slidePrev}>◀ Previous</button>
        <button onClick={slideNext}>Next ▶</button>
      </div>

      {/* CALENDAR MONTHS */}
      <div style={{ marginTop: 20, display: "flex", gap: 20, overflowX: "auto", paddingBottom: 20 }}>
        {[month1, month2, month3].map((m, idx) => (
          <div
            key={idx}
            style={{
              minWidth: 350,
              background: "#fff",
              padding: 12,
              borderRadius: 12,
              border: "1px solid #dcdcdc",
            }}
          >
            <h3 style={{ textAlign: "center" }}>
              {m.toLocaleString("default", { month: "long" })} {m.getFullYear()}
            </h3>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 6 }}>
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((w) => (
                <div key={w} style={{ textAlign: "center", fontWeight: 600 }}>
                  {w}
                </div>
              ))}

              {buildMonth(m).map((c, i) => renderCell(c, i))}
            </div>
          </div>
        ))}
      </div>

      {/* POPUP */}
      {popupVisible && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999,
          }}
          onClick={() => setPopupVisible(false)}
        >
          <div
            style={{
              background: "#fff",
              padding: "20px 25px",
              width: "520px",
              maxHeight: "80vh",
              overflowY: "auto",
              borderRadius: 12,
              boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 style={{ marginBottom: 10 }}>Event Details</h2>
            <hr style={{ marginBottom: 20 }} />

            {popupRecords.map((e, i) => {
              const type = e.type === "planned" ? "Planned" : "Issue";

              const typeColor =
                e.type === "planned"
                  ? { bg: "#E8F5E9", color: "#1B5E20" }
                  : { bg: "#FFEBEE", color: "#B71C1C" };

              return (
                <div
                  key={i}
                  style={{
                    border: "1px solid #ddd",
                    padding: 15,
                    borderRadius: 10,
                    marginBottom: 20,
                    background: "#fafafa",
                  }}
                >
                  {/* Header Section */}
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                    <span
                      style={{
                        background: typeColor.bg,
                        color: typeColor.color,
                        padding: "4px 10px",
                        borderRadius: 20,
                        fontSize: 12,
                        fontWeight: "bold",
                      }}
                    >
                      {type}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 style={{ margin: "0 0 10px 0" }}>
                    {e.type === "planned"
                      ? e.rowData.summary || "No Title"
                      : e.rowData.issueName || "No Title"}
                  </h3>

                  {/* Raw JSON / Details */}
                  <div
                    style={{
                      background: "#fff",
                      padding: 12,
                      borderRadius: 8,
                      border: "1px solid #ddd",
                      fontSize: 12,
                      lineHeight: "18px",
                    }}
                  >
                    {e.rowData.summary && (
                      <>
                        <p><strong>RFC:</strong> {e.rowData.rfc || "—"}</p>
                        <p><strong>Summary:</strong> {e.rowData.summary}</p>
                        <p><strong>Raised By Team:</strong> {e.rowData.raisedByTeam || "—"}</p>
                        <p><strong>Status:</strong> {e.rowData.status || "—"}</p>
                        <p><strong>Demand ID:</strong> {e.rowData.demandId || "—"}</p>
                        <p><strong>Down Time:</strong> {e.rowData.downTime || "—"}</p>
                        <p><strong>Start Date:</strong> {e.rowData.startDate || "—"}</p>
                        <p><strong>End Date:</strong> {e.rowData.endDate || "—"}</p>
                      </>
                    )}
                    {e.rowData.issueName && (
                      <>
                        <p><strong>Issue Name:</strong> {e.rowData.issueName}</p>
                        <p><strong>Sev Type:</strong> {e.rowData.sevType || "—"}</p>
                        <p><strong>Incident No:</strong> {e.rowData.incidentNumber || "—"}</p>
                        <p><strong>Issue Related Team:</strong> {e.rowData.issueRelatedTeams || "—"}</p>
                        <p><strong>Start Time:</strong> {e.rowData.issueStartTime || "—"}</p>
                        <p><strong>End Time:</strong> {e.rowData.issueEndTime || "—"}</p>
                        <p><strong>Shift Person:</strong> {e.rowData.shiftPersons || "—"}</p>
                        <a href={`${CONFIG.BASE_API_URL}uploads/${e.rowData.fileName}`} target="_blank" rel="noopener noreferrer">
                          Download File
                        </a>
                        <p>
                          <strong>Impact App:</strong>{" "}
                          {(() => {
                            try {
                              const apps = JSON.parse(e.rowData.impactApps);   // Parse string → array

                              if (Array.isArray(apps) && apps.length > 0) {
                                return apps.join(", ");
                              }
                              return "—";
                            } catch {
                              return "—";
                            }
                          })()}
                        </p>
                        <p><strong>Issue root cause:</strong> {e.rowData.issueRootCause || "—"}</p>
                        <p><strong>Resolution:</strong> {e.rowData.issueResolution || "—"}</p>
                      </>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, marginTop: 15 }}>
                    <button
                      style={{
                        padding: "6px 14px",
                        background: "#0288D1",
                        color: "#fff",
                        border: "none",
                        borderRadius: 6,
                        cursor: "pointer",
                      }}
                      onClick={() => {
                        if (e.type === "issue") navigate(`/issue/edit/${e.rowData.id}`);
                        else navigate(`/planned/edit/${e.rowData.id}`);
                      }}
                    >
                      Edit
                    </button>

                    <button
                      style={{
                        padding: "6px 14px",
                        background: "#D32F2F",
                        color: "#fff",
                        border: "none",
                        borderRadius: 6,
                        cursor: "pointer",
                      }}
                      onClick={async () => {
                        const isIssue = e.type === "issue";
                        const id = e.rowData.id;

                        const url = isIssue
                          ? `${CONFIG.BASE_API_URL}api/issues/delete/${id}`
                          : `${CONFIG.BASE_API_URL}api/planned/delete${id}`;

                        if (!window.confirm("Are you sure you want to delete this record?")) {
                          return;
                        }

                        try {
                          const res = await fetch(url, {
                            method: "DELETE"
                          });

                          if (!res.ok) {
                            throw new Error("Delete failed");
                          }

                          alert("Deleted successfully");
                          window.location.reload(); // or refresh list directly
                        } catch (err) {
                          console.error(err);
                          alert("Error deleting record");
                        }
                      }}

                    >
                      Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default Calendar;
