import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { CONFIG } from "../config/api";

const initialState = {
    serverIp: "",
    userName: "",
    password: ""
};

function UserCreate() {
    const navigate = useNavigate();
    const { id } = useParams();
    const [form, setForm] = useState(initialState);

    const isEdit = Boolean(id);

    useEffect(() => {
        if (isEdit) {
            fetch(`${CONFIG.BASE_API_URL}api/automationuser/${id}`)
                .then((res) => {
                    if (!res.ok) {
                        throw new Error("Failed to fetch record");
                    }
                    return res.json();
                })
                .then((data) => setForm(data))
                .catch((err) => console.error(err));
        }
    }, [id, isEdit]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const method = isEdit ? "PUT" : "POST";
        const url = isEdit
            ? `${CONFIG.BASE_API_URL}api/automationuser/${id}`
            : `${CONFIG.BASE_API_URL}/automationuser`;

        try {
            const response = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form)
            });

            if (!response.ok) {
                throw new Error("Save failed");
            }

            alert(isEdit ? "Updated Successfully!" : "Saved Successfully!");
            navigate("/userTable");
        } catch (error) {
            console.error(error);
            alert("Error saving data");
        }
    };

    return (
        <div className="container mt-3">
            <div className="card shadow-sm">
                <div className="card-body">
                    <h4 className="text-center mb-4">
                        {isEdit ? "Update Record" : "Create Automation User"}
                    </h4>

                    <form onSubmit={handleSubmit}>
                        <div className="row">
                            <div className="col-md-4 mb-3">
                                <label className="form-label">Server IP</label>
                                <input
                                    type="text"
                                    name="serverIp"
                                    className="form-control"
                                    value={form.serverIp || ""}
                                    onChange={handleChange}
                                    placeholder="Enter server IP"
                                    required
                                />
                            </div>

                            <div className="col-md-4 mb-3">
                                <label className="form-label">Username</label>
                                <input
                                    type="text"
                                    name="userName"
                                    className="form-control"
                                    value={form.userName}
                                    onChange={handleChange}
                                    placeholder="Enter username"
                                    required
                                />
                            </div>

                            <div className="col-md-4 mb-3">
                                <label className="form-label">Password</label>
                                <input
                                    type="password"
                                    name="password"
                                    className="form-control"
                                    value={form.password}
                                    onChange={handleChange}
                                    placeholder="Enter password"
                                    required
                                />
                            </div>
                        </div>

                               <div className="d-flex gap-2 mt-3">
                            <button type="submit" className="btn btn-primary">
                                {isEdit ? "Update" : "Save"}
                            </button>

                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={() => navigate("/userTable")}
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default UserCreate;
