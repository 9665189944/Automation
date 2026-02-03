import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CONFIG } from "../config/api";


function Login() {
  const [userId, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [forgotMode, setForgotMode] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // LOGIN API
  const handleLogin = async () => {
    if (!userId || !password) {
      alert("Enter username and password");
      return;
    }

    setLoading(true);

    try {
      const resp = await fetch(`${CONFIG.BASE_API_URL}/api/users/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, password })
      });

      const data = await resp.json();

      console.log(data.role + "data after login")
      if (resp.ok) {
        localStorage.setItem(
          "auth",
          JSON.stringify({
            token: data.token,
            role: data.role,
            rights: data.rights,
            username: data.username
          })
        );

        navigate("/dailyMeeting", { replace: true });

      } else {
        alert(data.message || "Invalid login");
      }
    } catch {
      alert("Server error");
    } finally {
      setLoading(false);
    }
  };

  // FORGOT PASSWORD (UI only)
  const handleForgotPassword = () => {
    if (!userId) {
      alert("Enter your username or email");
      return;
    }

    alert("Password reset link will be sent");
    setForgotMode(false);
  };

  return (
    <div style={styles.page}>
      <div style={styles.background} />

      <div style={styles.loginBox}>
        <h3 style={styles.title}>
          {forgotMode ? "Forgot Password" : "Welcome to TBO"}
        </h3>

        <label style={styles.label}>Username / Email</label>
        <input
          type="text"
          value={userId}
          onChange={(e) => setUsername(e.target.value)}
          style={styles.input}
        />

        {!forgotMode && (
          <>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
            />
          </>
        )}

        <button
          onClick={forgotMode ? handleForgotPassword : handleLogin}
          disabled={loading}
          style={styles.button}
        >
          {loading
            ? "Please wait..."
            : forgotMode
              ? "Reset Password"
              : "Login"}
        </button>

        {!forgotMode && (
          <p style={styles.forgot} onClick={() => setForgotMode(true)}>
            Forgot password?
          </p>
        )}

        {forgotMode && (
          <p style={styles.forgot} onClick={() => setForgotMode(false)}>
            Back to login
          </p>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "70vh",
    display: "flex",
    alignItems: "center",
    paddingLeft: "40px",
    position: "relative"
  },
  background: {
    position: "fixed",
    inset: 0,
    backgroundImage: "url('/src/assets/ScoreboardLoginBg.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    zIndex: -1
  },
  loginBox: {
    maxWidth: "340px",
    padding: "24px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    backgroundColor: "#fff",
    boxShadow: "0 10px 30px rgba(0,0,0,0.25)"
  },
  title: {
    textAlign: "center",
    marginBottom: "20px",
    fontSize: "20px",
    fontWeight: 600
  },
  label: {
    fontSize: "13px",
    marginTop: "12px",
    marginBottom: "4px"
  },
  input: {
    width: "100%",
    padding: "8px",
    borderRadius: "4px",
    border: "1px solid #ccc"
  },
  button: {
    marginTop: "20px",
    width: "100%",
    padding: "10px",
    backgroundColor: "#e1451a",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer"
  },
  forgot: {
    marginTop: "12px",
    fontSize: "13px",
    textAlign: "right",
    color: "#1976d2",
    cursor: "pointer"
  }
};

export default Login;
