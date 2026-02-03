
import React, { useEffect, useRef, useState } from "react";
import { AgGridReact } from "ag-grid-react";
import { useNavigate } from "react-router-dom";
import { FaEdit } from "react-icons/fa";
import { CONFIG } from "../config/api";

import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";

function UserTable() {
    const navigate = useNavigate();
    const gridApi = useRef(null);
    const [rowData, setRowData] = useState([]);

    const columnDefs = [
       
        { headerName: "ServerIp", field: "serverIp" },
        { headerName: "UserName", field: "userName" },
        {
            headerName: "Password", field: "password", valueGetter: () => "********",
            filter: false
        },
         {
            headerName: "Edit",
            width: 80,
            cellRenderer: (params) => (
                <FaEdit
                    style={{ cursor: "pointer", color: "#0d6efd" }}
                    onClick={() => navigate(`/userCreate/edit/${params.data.id}`)}
                />
            ),
            suppressMenu: true,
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
        fetch(`${CONFIG.BASE_API_URL}api/automationuser`)
            .then(res => res.json())
            .then(data => setRowData(data));
    }, []);

    const onGridReady = (params) => {
        gridApi.current = params.api;
    };

    const onSearchChange = (e) => {
        gridApi.current?.setGridOption(
            "quickFilterText",
            e.target.value
        );
    };

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h3> Automation User</h3>
                <button
                    style={styles.addButton}
                    onClick={() => navigate("/userCreate")}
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
    }
};



export default UserTable;

