import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";


function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {

    localStorage.removeItem("auth");
    setOpen(false);
    navigate("/", { replace: true });
  };
  const auth = JSON.parse(localStorage.getItem("auth"));

  const hasRight = (right) => auth?.rights?.includes(right);




  return (
    <>
      {/* Top Bar */}
      <div style={styles.topBar}>
        <button onClick={() => setOpen(true)} style={styles.menuBtn}>
          ☰
        </button>
      </div>

      {open && <div style={styles.overlay} onClick={() => setOpen(false)} />}

      {/* Sidebar */}
      <div
        style={{
          ...styles.sidebar,
          transform: open ? "translateX(0)" : "translateX(-100%)"
        }}
      >
        <button style={styles.closeBtn} onClick={() => setOpen(false)}>
          ×
        </button>

        {hasRight("VIEW_USER") && (
          <NavLink
            to="/tBOUserTable"
            style={styles.link}
            onClick={() => setOpen(false)}
          >
            Users
          </NavLink>
        )}

         {hasRight("VIEW_USER") && (
          <NavLink
            to="/userTable"
            style={styles.link}
            onClick={() => setOpen(false)}
          >
            User Create
          </NavLink>
        )}


        {hasRight("VIEW_TAB1") && (
          <NavLink
            to="/automationTable"
            style={styles.link}
            onClick={() => setOpen(false)}
          >
            SmsAutomation
          </NavLink>)}
        

          {hasRight("VIEW_TAB1") && (
          <NavLink
            to="/automationMaster"
            style={styles.link}
            onClick={() => setOpen(false)}
          >
            AutomationMaster
          </NavLink>)}

         {hasRight("VIEW_TAB1") && (
          <NavLink
            to="/calendar"
            style={styles.link}
            onClick={() => setOpen(false)}
          >
            Calendar
          </NavLink>)}
          {hasRight("VIEW_TAB1") && (
          <NavLink
            to="/preActivity"
            style={styles.link}
            onClick={() => setOpen(false)}
          >
            PreActivity
          </NavLink>)}
          {hasRight("VIEW_TAB1") && (
          <NavLink
            to="/activityTable"
            style={styles.link}
            onClick={() => setOpen(false)}
          >
            Activity Table
          </NavLink>)}

           {hasRight("VIEW_TAB1") && (
          <NavLink
            to="/createRequest"
            style={styles.link}
            onClick={() => setOpen(false)}
          >
            CreateRequest
          </NavLink>)}


        <NavLink
          to="/dailyMeeting"
          style={styles.link}
          onClick={() => setOpen(false)}
        >
          Daily Meeting
        </NavLink>


        {!localStorage.getItem("auth") && (
          <NavLink to="/" style={styles.link}>
            login
          </NavLink>)}

        {localStorage.getItem("auth") && (
          <NavLink to="/" onClick={handleLogout} style={styles.link}>
            Logout
          </NavLink>
        )}
        
      </div>

      {/* Spacer */}
      <div style={{ height: "56px" }} />
    </>
  );
}

const styles = {
  topBar: {
    position: "fixed",      // 🔹 sticky
    top: 0,
    left: 0,
    right: 0,
    height: "56px",
    backgroundColor: "#e1451aff",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    padding: "0 16px",
    zIndex: 100
  },
  menuBtn: {
    fontSize: "22px",
    background: "none",
    border: "none",
    color: "#fff",
    cursor: "pointer",
    marginRight: "16px"
  },
  title: {
    fontSize: "18px",
    fontWeight: "600"
  },
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.4)",
    zIndex: 90
  },
  sidebar: {
    position: "fixed",      // 🔹 sticky
    top: 0,
    left: 0,
    width: "240px",
    height: "100vh",
    backgroundColor: "#fff",
    boxShadow: "2px 0 8px rgba(0,0,0,0.2)",
    padding: "16px",
    zIndex: 110,
    transition: "transform 0.3s ease",
    overflowY: "auto"
  },
  closeBtn: {
    fontSize: "22px",
    background: "none",
    border: "none",
    cursor: "pointer",
    marginBottom: "20px"
  },
  link: {
    display: "block",
    padding: "12px 0",
    color: "#333",
    textDecoration: "none",
    fontSize: "15px",
    fontWeight: "500"
  }
};

export default Navbar;
