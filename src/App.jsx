import React, { useEffect } from "react";
import { Routes, Route, useLocation, Navigate, useNavigate } from "react-router-dom";

import AllowForm from "./component/AllowForm";
import AutomationTable from "./component/AutomationTable";
import UserForm from "./component/UserForm";
import Navbar from "./component/Navbar";
import Login from "./component/Login";
import DailyMeeting from "./component/DailyMeeting";
import Calendar from "./component/Calendar";
import Planned from "./component/Planned";
import IssueForm from "./component/IssueForm";
import { startSessionMonitor, stopSessionMonitor } from "./component/sessionManager";
import AutomationMaster from "./component/AutomationMaster";
import AutomationMasterForm from "./component/AutomationMasterForm";
import UserCreate from "./component/UserCreate";
import UserTable  from "./component/UserTable";
import AutomationShOutput from "./component/AutomationShOutput";
import TBOUserTable from"./component/TBOUserTable";
import CreateRequest from "./component/CreateRequest";
import PreActivity from "./component/PreActivity";
import ActivityTable from "./component/ActivityTable";

const isLoggedIn = () => !!localStorage.getItem("auth");

function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const showNavbar = isLoggedIn() && location.pathname !== "/";

  const loggedIn = isLoggedIn();

useEffect(() => {
  if (isLoggedIn()) {
    startSessionMonitor(() => {
      stopSessionMonitor(false);     // auto expiry
      localStorage.removeItem("auth");
      navigate("/", { replace: true });
    });
  } else {
    stopSessionMonitor(true);
  }

  return () => stopSessionMonitor(true);
}, [navigate]);

  return (
    <div>
      <Navbar />

      <div style={{ marginTop: showNavbar ? "60px" : "0px" }}>
        <Routes>
          <Route
            path="/"
            element={
              isLoggedIn() ? <Navigate to="/dailyMeeting" replace /> : <Login />
            }
          />


          <Route
            path="/userForm"
            element={
              isLoggedIn() ? <UserForm /> : <Navigate to="/" replace />
            }
          />

          <Route
            path="/automationTable"
            element={
              isLoggedIn() ? <AutomationTable /> : <Navigate to="/" replace />
            }
          />

          <Route
            path="/allowForm"
            element={
              isLoggedIn() ? <AllowForm /> : <Navigate to="/" replace />
            }
          />

          <Route
            path="/allowForm/:id"
            element={
              isLoggedIn() ? <AllowForm /> : <Navigate to="/" replace />
            }
          />
           <Route
            path="/calendar"
            element={
              isLoggedIn() ? <Calendar /> : <Navigate to="/" replace />
            }
          />
          <Route
            path="/planned"
            element={
              isLoggedIn() ? <Planned /> : <Navigate to="/" replace />
            }
          />
          <Route
            path="/issueForm"
            element={
              isLoggedIn() ? <IssueForm /> : <Navigate to="/" replace />
            }
          />
           <Route
            path="/issueForm"
            element={
              isLoggedIn() ? <IssueForm /> : <Navigate to="/" replace />
            }
          />
           <Route
            path="/automationMaster"
            element={
              isLoggedIn() ? <AutomationMaster /> : <Navigate to="/" replace />
            }
          />
          
           <Route
            path="/automationMasterForm"
            element={
              isLoggedIn() ? <AutomationMasterForm /> : <Navigate to="/" replace />
            }
          />
          <Route
            path="/automationmaster/edit/:keyword"
            element={
              isLoggedIn() ? <AutomationMasterForm /> : <Navigate to="/" replace />
            }
          />
          <Route path="/planned/edit/:id" element= { isLoggedIn() ?<Planned /> : <Navigate to="/" replace/>} />
          <Route path="/issue/edit/:id" element={isLoggedIn() ?<IssueForm /> : <Navigate to="/" replace/>} />

          <Route path="/dailyMeeting" element={<DailyMeeting />} />
            <Route
            path="/userCreate"
            element={
              isLoggedIn() ? <UserCreate /> : <Navigate to="/" replace />
            }
          />
          <Route
            path="/userCreate/edit/:id"
            element={
              isLoggedIn() ? <UserCreate /> : <Navigate to="/" replace />
            }
          />
           <Route
            path="/userTable"
            element={
              isLoggedIn() ? <UserTable /> : <Navigate to="/" replace />
            }
          />
          <Route
             path="/automationmaster/output/:id"
              element={isLoggedIn() ? <AutomationShOutput /> : <Navigate to="/" replace/>}
             />
              <Route
            path="/tBOUserTable"
            element={
              isLoggedIn() ? <TBOUserTable /> : <Navigate to="/" replace />
            }
          />
          
           <Route
            path="/createRequest"
            element={
              isLoggedIn() ? <CreateRequest /> : <Navigate to="/" replace />
            }
          />
      
       <Route
            path="/preActivity"
            element={
              isLoggedIn() ? <PreActivity /> : <Navigate to="/" replace />
            }
          />
          <Route
            path="/activityTable"
            element={
              isLoggedIn() ? <ActivityTable /> : <Navigate to="/" replace />
            }
          />
            </Routes>
      </div>
    </div>
  );
}

export default App;
