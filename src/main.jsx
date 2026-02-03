import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { ModuleRegistry, AllCommunityModule } from "ag-grid-community";
import "./assets/bootstrap-icons.css";

ModuleRegistry.registerModules([AllCommunityModule]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
       <App />
  </BrowserRouter>
);