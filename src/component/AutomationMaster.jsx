import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { AgGridReact } from "ag-grid-react";
import { ModuleRegistry, AllCommunityModule } from "ag-grid-community";
import { CONFIG } from "../config/api";

import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";

// register modules (required)
ModuleRegistry.registerModules([AllCommunityModule]);

const BASE_URL = `${CONFIG.BASE_API_URL}api/automationmaster`;

function AutomationMaster() {
  const [rowData, setRowData] = useState([]);
  const gridApiRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const res = await axios.get(BASE_URL);
      setRowData(res.data);
    } catch (err) {
      console.error("Error fetching data:", err);
    }
  };

  const columnDefs = [

    { headerName: "Keyword", field: "keyword" },
    { headerName: "Action", field: "action" },
    { headerName: "Application", field: "application" },
    { headerName: "Server Synonyms", field: "serverSynonyms" },
    { headerName: "Server IP", field: "serverIp" },
    { headerName: "SH Path", field: "shPath" },
    { headerName: "SH Name", field: "shName" },
    {
      headerName: "Edit",
      width: 70,
      pinned: "right",
      cellRenderer: (params) => (
        <div style={{ display: "flex", gap: 10 }}>
          {/* Edit */}
          <i
            className="bi bi-pencil-square"
            style={{ cursor: "pointer", color: "#1976d2" }}
            title="Edit"
            onClick={() =>
              navigate(`/automationmaster/edit/${params.data.id}`)
            }
          />

          {/* Run SH */}
          <button
            style={styles.shIconButton}
            onClick={() =>
              navigate(`/automationmaster/output/${params.data.id}`)
            }
          >
            Run SH
          </button>
        </div>
      ),
      filter: false,
      sortable: false


    }
    // { headerName: "Username", field: "username" },
    // {
    //   headerName: "Password",
    //   valueGetter: () => "••••••",
    //   filter: false
    // },
    // { headerName: "E-mail", field: "att1" }
  ];

  const defaultColDef = {
    sortable: true,
    filter: true,
    floatingFilter: true,
    resizable: true,
    minWidth: 140
  };

  const onGridReady = (params) => {
    gridApiRef.current = params.api;
  };

  const onSearchChange = (e) => {
    gridApiRef.current?.setGridOption(
      "quickFilterText",
      e.target.value
    );
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h3>SMS Automation Record Master</h3>
        <button
          style={styles.addButton}
          onClick={() => navigate("/automationMasterForm")}
        >
          Add New
        </button>
      </div>

      <div style={styles.searchRow}>
        <input
          type="text"
          placeholder="Search records..."
          style={styles.search}
          onChange={onSearchChange}
        />
      </div>

      <div
        className="ag-theme-alpine"
        style={{ height: 500, width: "100%" }}
      >
        <AgGridReact
          theme="legacy"
          rowData={rowData}
          columnDefs={columnDefs}
          defaultColDef={defaultColDef}
          pagination
          paginationPageSize={5}
          paginationPageSizeSelector={[5, 10, 20]}
          onGridReady={onGridReady}
        />
      </div>
    </div>
  );
}
const styles = {
  container: {
    maxWidth: "100%",
    margin: "30px",
    fontFamily: "Arial, sans-serif"
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "12px",
    flexWrap: "wrap"
  },
  addButton: {
    padding: "8px 16px",
    fontSize: "14px",
    backgroundColor: "#1976d2",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer"
  },
  searchRow: {
    marginBottom: "10px"
  },
  search: {
    padding: "8px 12px",
    fontSize: "14px",
    width: "260px",
    borderRadius: "4px",
    border: "1px solid #ccc"
  },
  shIconButton: {
    padding: "4px 10px",
    fontSize: "12px",
    borderRadius: "4px",
    border: "1px solid #2e7d32",
    backgroundColor: "transparent",
    color: "#2e7d32",
    cursor: "pointer",
    fontWeight: 500
  }
};

export default AutomationMaster;
