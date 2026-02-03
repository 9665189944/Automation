import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { CONFIG } from "../config/api";

const API_URL = `${CONFIG.BASE_API_URL}api/users`;

function UserForm({ isEdit = false, existingUser = {} }) {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: existingUser.firstName || "",
    lastName: existingUser.lastName || "",
    userId: existingUser.userId || "",
    password: "",
    userType: existingUser.userType || "",
    status: existingUser.status || "ACTIVE",
    emailId: existingUser.emailId || "",
    contactNo: existingUser.contactNo || "",
    circleId: existingUser.circleId || ""
  });

  const [loading, setLoading] = useState(false);

  const onChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    if (!form.firstName || !form.lastName) return "Name is required";
    if (!form.userId) return "User ID is required";
    if (!isEdit && !form.password) return "Password is required";
    if (!form.userType) return "User role is required";
    if (!form.circleId) return "Circle ID is required";
    return null;
  };

  const submit = async e => {
    e.preventDefault();

    const error = validate();
    if (error) {
      alert(error);
      return;
    }

    try {
      setLoading(true);

      if (isEdit) {
        await axios.put(
          `${API_URL}/${existingUser.pkUserId}`,
          { ...form, password: undefined }
        );
        alert("User updated successfully");
      } else {
        await axios.post(API_URL, form);
        alert("User created successfully");
      }

      navigate("/tBoUserTable");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Error saving user");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form style={styles.container} onSubmit={submit}>
      <h2 style={styles.title}>
        {isEdit ? "Update User" : "Create User"}
      </h2>

      <div style={styles.grid}>
        <input
          name="firstName"
          placeholder="First Name"
          value={form.firstName}
          onChange={onChange}
          style={styles.input}
        />

        <input
          name="lastName"
          placeholder="Last Name"
          value={form.lastName}
          onChange={onChange}
          style={styles.input}
        />

        <input
          name="userId"
          placeholder="User ID"
          value={form.userId}
          onChange={onChange}
          disabled={isEdit}
          style={{
            ...styles.input,
            backgroundColor: isEdit ? "#f2f2f2" : "#fff"
          }}
        />

        {!isEdit && (
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={onChange}
            style={styles.input}
          />
        )}

        <select
          name="userType"
          value={form.userType}
          onChange={onChange}
          style={styles.input}
        >
          <option value="">Select Role</option>
          <option value="1">Admin</option>
          <option value="2">Manager</option>
          <option value="3">User</option>
        </select>

        <select
          name="status"
          value={form.status}
          onChange={onChange}
          style={styles.input}
        >
          <option value="ACTIVE">ACTIVE</option>
          <option value="INACTIVE">INACTIVE</option>
        </select>

        <input
          name="emailId"
          placeholder="Email"
          value={form.emailId}
          onChange={onChange}
          style={styles.input}
        />

        <input
          name="contactNo"
          placeholder="Contact No"
          value={form.contactNo}
          onChange={onChange}
          style={styles.input}
        />

        <input
          name="circleId"
          placeholder="Circle ID"
          value={form.circleId}
          onChange={onChange}
          style={styles.input}
        />
      </div>

      <div className="d-flex gap-2 mt-3">
        <button
          type="submit"
          className="btn btn-primary"
          disabled={loading}
        >
          {loading ? "Saving..." : isEdit ? "Update" : "Create"}
        </button>

        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => navigate("/tBoUserTable")}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

const styles = {
  container: {
    maxWidth: "700px",
    margin: "30px auto",
    padding: "25px",
    borderRadius: "8px",
    background: "#ffffff",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)"
  },
  title: {
    marginBottom: "20px",
    textAlign: "center"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "15px"
  },
  input: {
    padding: "10px",
    fontSize: "14px",
    borderRadius: "4px",
    border: "1px solid #ccc"
  }
};

export default UserForm;
