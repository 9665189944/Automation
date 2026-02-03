// // import { useEffect, useState } from "react";
// // import { useNavigate } from "react-router-dom";
// // import axios from "axios";

// // const BASE_URL = "http://localhost:8080/api/automationmaster";

// // function AutomationMaster() {
// //   const [data, setData] = useState([]);
// //   const navigate = useNavigate();

// //   const loadData = async () => {
// //     try {
// //       const res = await axios.get(BASE_URL);
// //       setData(res.data);
// //     } catch (err) {
// //       console.error("Error fetching data:", err);
// //     }
// //   };

// //   useEffect(() => {
// //     loadData();
// //   }, []);

// //   // const handleRowClick = (keyword) => {
// //   //   navigate(`/automationmaster/edit/${keyword}`);
// //   // };

// //   return (
// //     <div style={styles.container}>
// //       <h3 style={styles.sectionTitle}>Add New SMS Automation Record</h3>
// //       <button
// //         onClick={() => navigate("/automationMasterForm")}
// //         style={styles.addButton}
// //       >
// //         Add New
// //       </button>

// //       <h3 style={styles.sectionTitle}>Records</h3>

// //       <table style={styles.table}>
// //         <thead>
// //           <tr>
// //             <th style={styles.th}>Keyword</th>
// //             <th style={styles.th}>Action</th>
// //             <th style={styles.th}>Application</th>
// //             <th style={styles.th}>Server Synonyms</th>
// //             <th style={styles.th}>Server IP</th>
// //             <th style={styles.th}>SH Path</th>
// //             <th style={styles.th}>SH Name</th>
// //             <th style={styles.th}>Username</th>
// //             <th style={styles.th}>Password</th>
// //             <th style={styles.th}>E-mail</th>
// //             <th style={styles.th}></th>
// //           </tr>
// //         </thead>

// //         <tbody>
// //           {data.map((row) => (
// //           <tr  key={row.id} >
// //               <td style={styles.td}>{row.keyword}</td>
// //               <td style={styles.td}>{row.action}</td>
// //               <td style={styles.td}>{row.application}</td>
// //               <td style={styles.td}>{row.serverSynonyms}</td>
// //               <td style={styles.td}>{row.serverIp}</td>
// //               <td style={styles.td}>{row.shPath}</td>
// //               <td style={styles.td}>{row.shName}</td>
// //               <td style={styles.td}>{row.username}</td>
// //               <td style={styles.td}>••••••</td>
// //               <td style={styles.td}>{row.att1}</td>
// //               <td key={row.id}
// //                 style={{ ...styles.td, cursor: "pointer", textAlign: "center" }}
// //               onClick={() => navigate(`/automationmaster/edit/${row.id}`)}> <i className="bi bi-pencil-square"></i></td>
// //             </tr>
// //           ))}
// //         </tbody>
// //       </table>
// //     </div>
// //   );
// // }

// // const styles = {
// //   container: {
// //     fontFamily: "Arial, sans-serif",
// //     maxWidth: "1200px",
// //     margin: "40px auto",
// //     color: "#333"
// //   },
// //   sectionTitle: {
// //     margin: "20px 0 12px",
// //     fontSize: "18px"
// //   },
// //   addButton: {
// //     padding: "8px 16px",
// //     fontSize: "14px",
// //     backgroundColor: "#1976d2",
// //     color: "#fff",
// //     border: "none",
// //     borderRadius: "4px",
// //     cursor: "pointer",
// //     marginBottom: "20px"
// //   },
// //   table: {
// //     width: "100%",
// //     borderCollapse: "collapse",
// //     marginTop: "10px",
// //     backgroundColor: "#fff",
// //     boxShadow: "0 2px 8px rgba(0,0,0,0.08)"
// //   },
// //   th: {
// //     backgroundColor: "#f5f7fa",
// //     padding: "10px",
// //     textAlign: "left",
// //     fontSize: "14px",
// //     borderBottom: "1px solid #ddd"
// //   },
// //   tr: {
// //     backgroundColor: "#fff",
// //     cursor: "pointer"
// //   },
// //   td: {
// //     padding: "10px",
// //     fontSize: "14px",
// //     borderBottom: "1px solid #eee",
// //     whiteSpace: "nowrap"
// //   }
// // };

// // export default AutomationMaster;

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

// import { useEffect, useRef, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import { AgGridReact } from "ag-grid-react";
// import { ModuleRegistry, AllCommunityModule } from "ag-grid-community";

// import "ag-grid-community/styles/ag-grid.css";
// import "ag-grid-community/styles/ag-theme-alpine.css";
// import "bootstrap-icons/font/bootstrap-icons.css";

// // Register AG Grid modules
// ModuleRegistry.registerModules([AllCommunityModule]);

// const BASE_URL = "http://localhost:8080/api/automationmaster";

// function AutomationMaster() {
//   const [rowData, setRowData] = useState([]);
//   const gridApiRef = useRef(null);
//   const navigate = useNavigate();

//   useEffect(() => {
//     loadData();
//   }, []);

//   const loadData = async () => {
//     try {
//       const res = await axios.get(BASE_URL);
//       setRowData(res.data);
//     } catch (err) {
//       console.error("Error fetching data:", err);
//     }
//   };

//   const columnDefs = [
//     { headerName: "Keyword", field: "keyword", pinned: "left" },
//     { headerName: "Action", field: "action" },
//     { headerName: "Application", field: "application" },
//     { headerName: "Server Synonyms", field: "serverSynonyms" },
//     { headerName: "Server IP", field: "serverIp" },
//     { headerName: "SH Path", field: "shPath" },
//     { headerName: "SH Name", field: "shName" },

//     {
//       headerName: "Actions",
//       pinned: "right",
//       width: 160,
//       sortable: false,
//       filter: false,
//       cellRenderer: (params) => (
//         <div style={styles.actionCell}>
//           <i
//             className="bi bi-pencil-square"
//             title="Edit"
//             style={styles.editIcon}
//             onClick={() =>
//               navigate(`/automationmaster/edit/${params.data.id}`)
//             }
//           />
//           <button
//             style={styles.runBtn}
//             onClick={() =>
//               navigate(`/automationmaster/output/${params.data.id}`)
//             }
//           >
//             Run SH
//           </button>
//         </div>
//       )
//     }
//   ];

//   const defaultColDef = {
//     sortable: true,
//     filter: true,
//     floatingFilter: true,
//     resizable: true,
//     minWidth: 140
//   };

//   const onGridReady = (params) => {
//     gridApiRef.current = params.api;
//   };

//   const onSearchChange = (e) => {
//     gridApiRef.current?.setGridOption(
//       "quickFilterText",
//       e.target.value
//     );
//   };

//   return (
//     <div style={styles.page}>
//       <div style={styles.card}>
//         {/* Header */}
//         <div style={styles.header}>
//           <h3 style={styles.title}>SMS Automation Record Master</h3>

//           <button
//             style={styles.addButton}
//             onClick={() => navigate("/automationMasterForm")}
//           >
//             + Add New
//           </button>
//         </div>

//         {/* Search */}
//         <div style={styles.searchRow}>
//           <input
//             type="text"
//             placeholder="Search records..."
//             style={styles.search}
//             onChange={onSearchChange}
//           />
//         </div>

//         {/* AG Grid */}
//         <div
//           className="ag-theme-alpine"
//           style={{
//             height: 500,
//             width: "100%",
//             borderRadius: "8px",
//             overflow: "hidden"
//           }}
//         >
//           <AgGridReact
//             rowData={rowData}
//             columnDefs={columnDefs}
//             defaultColDef={defaultColDef}
//             pagination
//             paginationPageSize={5}
//             paginationPageSizeSelector={[5, 10, 20]}
//             onGridReady={onGridReady}
//           />
//         </div>
//       </div>
//     </div>
//   );
// }

// const styles = {
//   page: {
//     backgroundColor: "#f4f6f8",
//     minHeight: "100vh",
//     padding: "30px",
//     fontFamily: "Arial, sans-serif"
//   },

//   card: {
//     backgroundColor: "#fff",
//     padding: "20px",
//     borderRadius: "10px",
//     boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
//   },

//   header: {
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center",
//     marginBottom: "16px",
//     flexWrap: "wrap"
//   },

//   title: {
//     margin: 0,
//     fontSize: "18px",
//     fontWeight: 600
//   },

//   addButton: {
//     padding: "8px 16px",
//     fontSize: "14px",
//     backgroundColor: "#1976d2",
//     color: "#fff",
//     border: "none",
//     borderRadius: "6px",
//     cursor: "pointer"
//   },

//   searchRow: {
//     marginBottom: "12px"
//   },

//   search: {
//     padding: "8px 12px",
//     fontSize: "14px",
//     width: "260px",
//     borderRadius: "6px",
//     border: "1px solid #ccc"
//   },

//   actionCell: {
//     display: "flex",
//     alignItems: "center",
//     gap: "10px"
//   },

//   editIcon: {
//     cursor: "pointer",
//     color: "#1976d2",
//     fontSize: "18px"
//   },

//   runBtn: {
//     padding: "4px 10px",
//     fontSize: "12px",
//     borderRadius: "6px",
//     border: "1px solid #2e7d32",
//     backgroundColor: "transparent",
//     color: "#2e7d32",
//     cursor: "pointer",
//     fontWeight: 500
//   }
// };

// export default AutomationMaster;


