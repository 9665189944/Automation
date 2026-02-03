import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import { CONFIG } from "../config/api";

import "react-toastify/dist/ReactToastify.css";

function AutomationMasterForm() {
  const navigate = useNavigate();
  const { keyword } = useParams();

  const [form, setForm] = useState({
    keyword: "",
    action: "",
    application: "",
    serverSynonyms: "",
    serverIp: "",
    shPath: "",
    shName: "",
    username: "",
    passwd: "",
    att1: "",
    att2: "",
  });

  useEffect(() => {
    if (keyword) {
      fetch(`${CONFIG.BASE_API_URL}api/automationmaster/${keyword}`)
        .then((res) => res.json())
        .then((data) => setForm(data))
        .catch((err) => {
          console.error(err);
          toast.error("Failed to load data");
        });
    }
  }, [keyword]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const method = keyword ? "PUT" : "POST";
    const url = keyword
      ? `${CONFIG.BASE_API_URL}api/automationmaster/${keyword}`
      : `${CONFIG.BASE_API_URL}api/automationmaster`;

    try {
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const message = await response.text(); 
      if (response.ok) {
        toast.success(message);
        setTimeout(() => {
          navigate("/automationMaster");
        }, 1500);
      } else {
        toast.error(message || "Something went wrong");
      }
    } catch (error) {
      console.error(error);
      toast.error("Server error");
    }
  };

  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />

      <div className="container mt-2">
        <div className="card shadow-sm">
          <div className="card-body">
            <h4 className="text-center mb-3">
              {keyword ? "Update Record" : "Create Automation Master"}
            </h4>

            <form onSubmit={handleSubmit}>
              {/* Row 1 */}
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Keyword</label>
                  <input
                    type="text"
                    name="keyword"
                    className="form-control"
                    value={form.keyword || ""}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">Action</label>
                  <input
                    type="text"
                    name="action"
                    className="form-control"
                    value={form.action || ""}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* Row 2 */}
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Application</label>
                  <input
                    type="text"
                    name="application"
                    className="form-control"
                    value={form.application || ""}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">Server Synonyms</label>
                  <input
                    type="text"
                    name="serverSynonyms"
                    className="form-control"
                    value={form.serverSynonyms || ""}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* Row 3 */}
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Server IP</label>
                  <input
                    type="text"
                    name="serverIp"
                    className="form-control"
                    value={form.serverIp || ""}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">SH Path</label>
                  <input
                    type="text"
                    name="shPath"
                    className="form-control"
                    value={form.shPath || ""}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* Row 4 */}
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">SH Name</label>
                  <input
                    type="text"
                    name="shName"
                    className="form-control"
                    value={form.shName || ""}
                    onChange={handleChange}
                  />
                </div>

                   <div className="col-md-6 mb-3">
                  <label className="form-label">E-mail</label>
                  <input
                    type="text"
                    name="att1"
                    className="form-control"
                    value={form.att1 || ""}
                    onChange={handleChange}
                  />
                </div>
                {/* <div className="col-md-6 mb-3">
                  <label className="form-label">Username</label>
                  <input
                    type="text"
                    name="username"
                    className="form-control"
                    value={form.username || ""}
                    onChange={handleChange}
                  />
                </div> */}
              </div>

              {/* Row 5 */}
              <div className="row">
                {/* <div className="col-md-6 mb-3">
                  <label className="form-label">Password</label>
                  <input
                    type="password"
                    name="passwd"
                    className="form-control"
                    value={form.passwd || ""}
                    onChange={handleChange}
                  />
                </div> */}

               
              </div>

              {/* Row 6 */}
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Attribute 2</label>
                  <input
                    type="text"
                    name="att2"
                    className="form-control"
                    value={form.att2 || ""}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="d-flex gap-2 mt-3">
                <button type="submit" className="btn btn-primary">
                  {keyword ? "Update" : "Save"}
                </button>

                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => navigate("/automationMaster")}
                >
                  Cancel
                </button>
              </div>
            </form>

          </div>
        </div>
      </div>
    </>
  );
}

export default AutomationMasterForm;
