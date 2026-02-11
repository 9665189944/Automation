import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { CONFIG } from "../config/api";

const APP_OPTIONS = ["SmartConnect", "Neolite", "OneServe"];

function normalizeImpactApps(value) {
  try {
    if (!value) return [];
    if (Array.isArray(value)) return value;
    if (typeof value === "string") {
      const trimmed = value.trim();
      if (trimmed.startsWith("[")) {
        const parsed = JSON.parse(trimmed);
        return Array.isArray(parsed) ? parsed.flat() : [];
      }
      return trimmed.split(",").map(v => v.trim()).filter(Boolean);
    }
  } catch (e) {
    console.error(e);
  }
  return [];
}

function IssueForm() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [loading, setLoading] = useState(false);
  const [showApps, setShowApps] = useState(false);

  const [form, setForm] = useState({
    issueName: "",
    sevType: "",
    incidentNumber: "",
    issueRelatedTeams: "",
    issueStartTime: "",
    issueEndTime: "",
    shiftPerson: "",
    issueResolution: "",
    impactApps: [],
    issueRootCause: "",
    issueIdentifiedBy: "",
    identifiedTime: "",
    existingFile: "",
    fileName: null,
  });

  useEffect(() => {
    if (!id) return;

    setLoading(true);
    fetch(`${CONFIG.BASE_API_URL}api/issues/${id}`)
      .then(res => res.json())
      .then(data => {
        setForm({
          ...data,
          impactApps: normalizeImpactApps(data.impactApps),
          existingFile: data.fileName || "",
          fileName: null,
        });
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handleChange = e =>
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleCheckbox = value =>
    setForm(prev => ({
      ...prev,
      impactApps: prev.impactApps.includes(value)
        ? prev.impactApps.filter(v => v !== value)
        : [...prev.impactApps, value],
    }));

  const handleFileChange = e =>
    setForm(prev => ({ ...prev, fileName: e.target.files[0] || null }));

  const handleSubmit = async e => {
    e.preventDefault();

    const fd = new FormData();
    fd.append("issueName", form.issueName);
    fd.append("sevType", form.sevType);
    fd.append("incidentNumber", form.incidentNumber);
    fd.append("issueRelatedTeams", form.issueRelatedTeams);
    fd.append("issueStartTime", form.issueStartTime);
    fd.append("issueEndTime", form.issueEndTime);
    fd.append("shiftPerson", form.shiftPerson);
    fd.append("issueResolution", form.issueResolution);
    fd.append("issueRootCause", form.issueRootCause);
    fd.append("issueIdentifiedBy", form.issueIdentifiedBy);
    fd.append("identifiedTime", form.identifiedTime);
    fd.append("impactApps", JSON.stringify(form.impactApps));
    fd.append("existingFile", form.existingFile || "");

    if (form.fileName) {
      fd.append("fileName", form.fileName);
    }

    const url = id
      ? `${CONFIG.BASE_API_URL}api/issues/${id}`
      : `${CONFIG.BASE_API_URL}api/issues`;

    await fetch(url, {
      method: id ? "PUT" : "POST",
      body: fd,
    });

    navigate("/calendar");
  };

  const handleDelete = async () => {
    if (!window.confirm("Delete this issue?")) return;
    await fetch(`${CONFIG.BASE_API_URL}api/issues/${id}`, { method: "DELETE" });
    navigate("/calendar");
  };

  return (
    <div className="container mt-2">
      <div className="card shadow-sm">
        <div className="card-body">
          <h4 className="text-center mb-3">
            {id ? "Edit Issue" : "Create Issue"}
          </h4>

          {loading && <div className="alert alert-info">Loading...</div>}

          <form onSubmit={handleSubmit}>

            {/* Row 1 */}
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Issue Name</label>
                <input
                  className="form-control"
                  name="issueName"
                  value={form.issueName || ""}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Incident Number</label>
                <input
                  className="form-control"
                  name="incidentNumber"
                  value={form.incidentNumber || ""}
                  onChange={handleChange}
                  required
                  pattern="^INC\\d{12}$"
                />
              </div>
            </div>

            {/* Row 2 */}
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Issue Team</label>
                <input
                  className="form-control"
                  name="issueRelatedTeams"
                  value={form.issueRelatedTeams || ""}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Identified By</label>
                <input
                  className="form-control"
                  name="issueIdentifiedBy"
                  value={form.issueIdentifiedBy || ""}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Row 3 */}
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Severity</label>
                <select
                  className="form-select"
                  name="sevType"
                  value={form.sevType || ""}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select</option>
                  <option>S1</option>
                  <option>S2</option>
                  <option>S3</option>
                </select>
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Shift Person</label>
                <select
                  className="form-select"
                  name="shiftPerson"
                  value={form.shiftPerson || ""}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select</option>
                  <option>Person A</option>
                  <option>Person B</option>
                  <option>Person C</option>
                </select>
              </div>
            </div>

            {/* Row 4 */}
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Issue Start Time</label>
                <input
                  type="datetime-local"
                  className="form-control"
                  name="issueStartTime"
                  value={form.issueStartTime || ""}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Issue End Time</label>
                <input
                  type="datetime-local"
                  className="form-control"
                  name="issueEndTime"
                  value={form.issueEndTime || ""}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Row 5 */}
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Resolution</label>
                <input
                  className="form-control"
                  name="issueResolution"
                  value={form.issueResolution || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Root Cause</label>
                <input
                  className="form-control"
                  name="issueRootCause"
                  value={form.issueRootCause || ""}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Impact Apps */}
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Impact Apps</label>
                <div
                  className="form-control"
                  style={{ cursor: "pointer" }}
                  onClick={() => setShowApps(!showApps)}
                >
                  {form.impactApps?.length
                    ? form.impactApps.join(", ")
                    : "Select apps"}
                </div>

                {showApps && (
                  <div className="border rounded p-2 mt-2">
                    {APP_OPTIONS.map(app => (
                      <div className="form-check" key={app}>
                        <input
                          className="form-check-input"
                          type="checkbox"
                          checked={form.impactApps.includes(app)}
                          onChange={() => handleCheckbox(app)}
                        />
                        <label className="form-check-label">{app}</label>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Row 6 */}
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Identified Time</label>
                <input
                  type="datetime-local"
                  className="form-control"
                  name="identifiedTime"
                  value={form.identifiedTime || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Artifact</label>
                <input
                  type="file"
                  className="form-control"
                  onChange={handleFileChange}
                />
              </div>
            </div>

            {/* Buttons */}
            <div className="d-flex gap-2 mt-3">
              <button type="submit" className="btn btn-primary">
                Save
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navigate("/calendar")}
              >
                Cancel
              </button>

              {id && (
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={handleDelete}
                >
                  Delete
                </button>
              )}
            </div>

          </form>
        </div>
      </div>
    </div>


  );
}
export default IssueForm;