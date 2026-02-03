// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { AgGridReact } from "ag-grid-react";
// import { ModuleRegistry, AllCommunityModule } from "ag-grid-community";

// import "ag-grid-community/styles/ag-grid.css";
// import "ag-grid-community/styles/ag-theme-alpine.css";

// // ✅ Register modules once
// ModuleRegistry.registerModules([AllCommunityModule]);
// import axios from "axios";

// const BASE_URL = "http://localhost:8080/api/automation";

// function AutomationTable() {
//   const [data, setData] = useState([]);
//   const navigate = useNavigate();

//     const [rowData, setRowData] = useState([]);

//   const columnDefs = [
//     { headerName: "Keyword", field: "keyword", sortable: true, filter: true },
//     { headerName: "Action", field: "action", sortable: true, filter: true },
//     { headerName: "Application", field: "application", filter: true },
//     { headerName: "Msisdn", field: "msisdn" },
//     { headerName: "Emp ID", field: "empId", sortable: true, filter: true },
//     { headerName: "Emp Name", field: "empName" }
//   ];

//   const defaultColDef = {
//     flex: 1,
//     minWidth: 120,
//     resizable: true
//   };
//   // Load all records
//   const loadData = async () => {
//     try {
//       const res = await axios.get(BASE_URL);
//       setData(res.data);
//       setRowData(res.data);
//     } catch (err) {
//       console.error("Error fetching data:", err);
//     }
//   };

//   useEffect(() => {
//     loadData();
//   }, []);

//   // Navigate to edit page
//   const handleRowClick = (id) => {
//     navigate(`/allowForm/${id}`);
//   };

//   return (
//    <div style={styles.container}>
//   {/* Header */}
//   <div style={styles.header}>
//     <h3 style={styles.title}>Records</h3>

//     <button
//       onClick={() => navigate("/allowForm")}
//       style={styles.addButton}
//     >
//       + Add New
//     </button>
//   </div>

//   {/* Grid Card */}
//   <div style={styles.card}>
//     <div className="ag-theme-alpine" style={styles.grid}>
//       <AgGridReact
//         rowData={rowData}
//         columnDefs={columnDefs}
//         defaultColDef={defaultColDef}
//         pagination
//         paginationPageSize={4}
//         paginationPageSizeSelector={[4, 5, 10]}
//       />
//     </div>
//   </div>
// </div>


// //   <table style={styles.table}>
//     //     <thead>
//     //       <tr>
//     //         <th style={styles.th}>Keyword</th>
//     //         <th style={styles.th}>Action</th>
//     //         <th style={styles.th}>Application</th>
//     //         <th style={styles.th}>MSISDN</th>
//     //         <th style={styles.th}>Emp ID</th>
//     //         <th style={styles.th}>E-mail</th>
//     //         <th style={styles.th}>Emp Name</th>
//     //         <th style={styles.th}> </th>
//     //       </tr>
//     //     </thead>
//     //     <tbody>
//     //       {data.map((row) => (
//     //            <tr key={row.id}>
//     //           <td style={styles.td}>{row.keyword}</td>
//     //           <td style={styles.td}>{row.action}</td>
//     //           <td style={styles.td}>{row.application}</td>
//     //           <td style={styles.td}>{row.msisdn}</td>
//     //           <td style={styles.td}>{row.empId}</td>
//     //           <td style={styles.td}>{row.emailId}</td>
//     //           <td style={styles.td}>{row.empName}</td>
//     //           <td key={row.id}
//     //             style={{ ...styles.td, cursor: "pointer", textAlign: "center" }}
//     //           onClick={() => handleRowClick(row.id)}> <i className="bi bi-pencil-square"></i></td>
//     //         </tr>
//     //       ))}
//     //     </tbody>
//     //   </table>

    
//   );
// }

// const styles = {
//   container: {
//     padding: "24px",
//     backgroundColor: "#f5f6fa",
//     minHeight: "100vh"
//   },

//   header: {
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center",
//     marginBottom: "16px"
//   },

//   title: {
//     margin: 0,
//     fontSize: "20px",
//     fontWeight: 600
//   },

//   addButton: {
//     padding: "8px 16px",
//     backgroundColor: "#1976d2",
//     color: "#fff",
//     border: "none",
//     borderRadius: "6px",
//     cursor: "pointer",
//     fontSize: "14px"
//   },

//   card: {
//     backgroundColor: "#fff",
//     borderRadius: "8px",
//     padding: "16px",
//     boxShadow: "0 2px 8px rgba(0,0,0,0.08)"
//   },

//   grid: {
//     height: 420,
//     width: "100%"
//   }
// };


// export default AutomationTable;
import React, { useEffect, useRef, useState } from "react";
import { AgGridReact } from "ag-grid-react";
import { useNavigate } from "react-router-dom";
import { FaEdit } from "react-icons/fa";
import { CONFIG } from "../config/api";

import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";

function AutomationTable() {
  const navigate = useNavigate();
  const gridApi = useRef(null);
  const [rowData, setRowData] = useState([]);

  const columnDefs = [
  
    { headerName: "Keyword", field: "keyword" },
    { headerName: "Action", field: "action" },
    { headerName: "Application", field: "application" },
    { headerName: "Msisdn", field: "msisdn" },
     { headerName: "Emp ID", field: "empId"},
    { headerName: "Emp Name", field: "empName" },
    { headerName: "Email ID", field: "emailId" },
      {
      headerName: "Edit",
      width: 80,
      cellRenderer: (params) => (
        <FaEdit
          style={{ cursor: "pointer", color: "#0d6efd" }}
          onClick={() => navigate(`/allowForm/${params.data.id}`)}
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
    fetch(`${CONFIG.BASE_API_URL}api/automation`)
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
           <h3>SMS Automation Record</h3>
           <button
             style={styles.addButton}
             onClick={() => navigate("/allowForm")}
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
      
   

export default AutomationTable;

