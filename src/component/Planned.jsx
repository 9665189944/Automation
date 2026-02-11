import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { CONFIG } from "../config/api";

function Planned() {
  const navigate = useNavigate();
  const { id } = useParams(); // for edit mode
  const mandatoryFields = ["rfc", "summary", "raisedByTeam", "startDate", "endDate"];

  const [form, setForm] = useState({
    rfc: "",
    summary: "",
    raisedByTeam: "",
    startDate: "",
    endDate: "",
    status: "",
    demandId: "",
    downTime: "",
  });

  useEffect(() => {
    if (id) {
      fetch(`${CONFIG.BASE_API_URL}api/planned/${id}`)
        .then((res) => res.json())
        .then((data) => setForm(data))
        .catch((err) => console.error(err));
    }
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const method = id ? "PUT" : "POST";
    const url = id
      ? `${CONFIG.BASE_API_URL}api/planned/${id}`
      : `${CONFIG.BASE_API_URL}api/planned`;

    try {
      await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      alert(id ? "Updated Successfully!" : "Saved Successfully!");
      navigate("/calendar");
    } catch (error) {
      console.error(error);
      alert("Error saving data");
    }
  };

  return (
    <div className="container mt-2">
      <div className="card shadow-sm">
        <div className="card-body">
          <h4 className="text-center mb-3">
            {id ? "Update Planned Event" : "Create Planned Event"}
          </h4>

          <form onSubmit={handleSubmit}>

            {/* Row 1 */}
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">RFC</label>
                <input
                  type="text"
                  name="rfc"
                  className="form-control"
                  value={form.rfc || ""}
                  onChange={handleChange}
                  required={mandatoryFields.includes("rfc")}
                  pattern="^CRQ\\d{12}$"
                  maxLength={15}
                  onInvalid={(e) =>
                    e.target.setCustomValidity(
                      "RFC must start with CRQ and contain 12 digits"
                    )
                  }
                  onInput={(e) => e.target.setCustomValidity("")}
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Summary</label>
                <input
                  type="text"
                  name="summary"
                  className="form-control"
                  value={form.summary || ""}
                  onChange={handleChange}
                  required={mandatoryFields.includes("summary")}
                />
              </div>
            </div>

            {/* Row 2 */}
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Raised By Team</label>
                <select
                  name="raisedByTeam"
                  className="form-select"
                  value={form.raisedByTeam || ""}
                  onChange={handleChange}
                  required={mandatoryFields.includes("raisedByTeam")}
                >
                  <option value="">Select Team</option>
                  <option value="Neolite">Neolite</option>
                  <option value="Smart App">Smart App</option>
                  <option value="One Serve">One Serve</option>
                  <option value="SAG">SAG</option>
                  <option value="TMG">TMG</option>
                  <option value="BAM">BAM</option>
                  <option value="Porting Portal">Porting Portal</option>
                </select>
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Status</label>
                <select
                  name="status"
                  className="form-select"
                  value={form.status || ""}
                  onChange={handleChange}
                >
                  <option value="">Select Status</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
            </div>

            {/* Row 3 */}
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Demand / JIRA ID</label>
                <input
                  type="text"
                  name="demandId"
                  className="form-control"
                  value={form.demandId || ""}
                  onChange={handleChange}
                  required={mandatoryFields.includes("demandId")}
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Down Time</label>
                <input
                  type="text"
                  name="downTime"
                  className="form-control"
                  value={form.downTime || ""}
                  onChange={handleChange}
                  required={mandatoryFields.includes("downTime")}
                />
              </div>
            </div>

            {/* Row 4 */}
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Start Date</label>
                <input
                  type="datetime-local"
                  name="startDate"
                  className="form-control"
                  value={form.startDate || ""}
                  onChange={handleChange}
                  required={mandatoryFields.includes("startDate")}
                  onInvalid={(e) =>
                    e.target.setCustomValidity("Please select Start Date")
                  }
                  onInput={(e) => e.target.setCustomValidity("")}
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">End Date</label>
                <input
                  type="datetime-local"
                  name="endDate"
                  className="form-control"
                  value={form.endDate || ""}
                  onChange={handleChange}
                  required={mandatoryFields.includes("endDate")}
                  onInvalid={(e) =>
                    e.target.setCustomValidity("Please select End Date")
                  }
                  onInput={(e) => e.target.setCustomValidity("")}
                />
              </div>
            </div>

            {/* Buttons */}
            <div className="d-flex gap-2 mt-3">
              <button type="submit" className="btn btn-primary">
                {id ? "Update" : "Save"}
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navigate("/calendar")}
              >
                Cancel
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>

  );
}

export default Planned;
