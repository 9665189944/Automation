import React, { useEffect, useRef, useState } from "react";
import { AgGridReact } from "ag-grid-react";
import { useNavigate } from "react-router-dom";
import { FaEdit } from "react-icons/fa";
import { CONFIG } from "../config/api";

import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";

function TBOUserTable() {
  const navigate = useNavigate();
  const gridApi = useRef(null);
  const [rowData, setRowData] = useState([]);

  const columnDefs = [
    { headerName: "User ID", field: "USER_ID" },
    { headerName: "User Type", field: "USER_TYPE" },
    { headerName: "Role", field: "USR_ROLE" },
    { headerName: "Status", field: "STATUS" },
    { headerName: "Circle Name", field: "CIRCLE_NAME" },
    { headerName: "Circle ID", field: "CIRCLE_ID" },
    {
      headerName: "Created Date",
      field: "CREATE_DATE"
    },
    {
      headerName: "Edit",
      width: 80,
      cellRenderer: (params) => (
        <FaEdit
          style={{ cursor: "pointer", color: "#0d6efd" }}
          onClick={() => navigate(`/userForm/${params.data.USER_ID}`)}
        />
      ),
      sortable: false,
      filter: false
    }
  ];

  const defaultColDef = {
    flex: 1,
    minWidth: 120,
    sortable: true,
    filter: true,
    floatingFilter: true,
    resizable: true
  };

  useEffect(() => {
    fetch(`${CONFIG.BASE_API_URL}api/users`)
      .then((res) => res.json())
      .then((data) => {
        const users = data.users.map((u) => ({
          ...u,
          CREATE_DATE: u["TO_CHAR(CREATE_DATE,'DD-MON-YYYY')"]
        }));
        setRowData(users);
      })
      .catch((err) => console.error("Error loading users", err));
  }, []);

  const onGridReady = (params) => {
    gridApi.current = params.api;
  };

  const onSearchChange = (e) => {
    gridApi.current?.setQuickFilter(e.target.value);
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h3>TBO Users</h3>
        <button
          style={styles.addButton}
          onClick={() => navigate("/userForm")}
        >
          Add New
        </button>
      </div>

      <div style={styles.searchRow}>
        <input
          type="text"
          placeholder="Search users..."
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
    }
};

export default TBOUserTable;
