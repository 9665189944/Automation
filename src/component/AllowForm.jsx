import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { CONFIG } from "../config/api";


const initialState = {
  keyword: "",
  action: "",
  application: "",
  msisdn: "",
  empId: "",
  emailId:"",
  empName:""

};

function AllowForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [form, setForm] = useState(initialState);
const [keywordList, setKeywordList] = useState([]);

  const isEdit = Boolean(id);

  // useEffect(() => {
  //   if (isEdit) {
  //     axios.get(`http://localhost:8080//api/automationmaster/${id}`).then((res) => {
  //       setForm(res.data);
  //     });
  //   }
  // }, [id, isEdit]);
  useEffect(() => {
      if (id) {
        fetch(`${CONFIG.BASE_API_URL}api/automation/${id}`)
          .then((res) => res.json())
          .then((data) => setForm(data))
          .catch((err) => console.error(err));
      }
       fetch(`${CONFIG.BASE_API_URL}api/automationmaster`)
    .then((res) => res.json())
    .then((list) => setKeywordList(list))
    .catch((err) => console.error(err));
}, [id]);
  

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();

  //   if (isEdit) {
  //     await axios.put(`http://localhost:8080/api/automation/${id}`, form);
  //   } else {
  //     await axios.post(`http://localhost:8080/api/automation`, form);
  //   }

  //   navigate(-1);
  // };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const method = isEdit ? "PUT" : "POST";
    const url = isEdit
      ? `${CONFIG.BASE_API_URL}api/automation/${id}`
      : `${CONFIG.BASE_API_URL}api/automation`;

    try {
      await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      alert(id ? "Updated Successfully!" : "Saved Successfully!");
      navigate(-1);
    } catch (error) {
      console.error(error);
      alert("Error saving data");
    }
  };

  return (
//    <div className="container mt-5 d-flex justify-content-center">
//   <form onSubmit={handleSubmit} className="card shadow p-4" style={{ width: 500 }}>
//     <h4 className="text-center mb-3">
//       {isEdit ? "Edit Record" : "Add Record"}
//     </h4>

//     <div className="row g-3">
//       <div className="col-md-6">
//         <label className="form-label">Keyword</label>
//         <input
//           className="form-control"
//           name="keyword"
//           value={form.keyword}
//           onChange={handleChange}
//         />
//       </div>

//       <div className="col-md-6">
//         <label className="form-label">Action</label>
//         <input
//           className="form-control"
//           name="action"
//           value={form.action}
//           onChange={handleChange}
//         />
//       </div>

//       <div className="col-md-6">
//         <label className="form-label">Application</label>
//         <input
//           className="form-control"
//           name="application"
//           value={form.application}
//           onChange={handleChange}
//         />
//       </div>

//       <div className="col-md-6">
//         <label className="form-label">MSISDN</label>
//         <input
//           className="form-control"
//           name="msisdn"
//           maxLength={10}
//           value={form.msisdn}
//           onChange={handleChange}
//         />
//       </div>

//       <div className="col-12">
//         <label className="form-label">Emp ID</label>
//         <input
//           className="form-control"
//           name="empId"
//           value={form.empId}
//           onChange={handleChange}
//         />
//       </div>

//       {/* NEW FIELD: Email ID */}
//       <div className="col-12">
//         <label className="form-label">Email ID</label>
//         <input
//           className="form-control"
//           type="email"
//           name="emailId"
//           value={form.emailId}
//           onChange={handleChange}
//         />
//       </div>

//       {/* NEW FIELD: Employee Name */}
//       <div className="col-12">
//         <label className="form-label">Employee Name</label>
//         <input
//           className="form-control"
//           name="empName"
//           value={form.empName}
//           onChange={handleChange}
//         />
//       </div>

//       <div className="col-12 d-flex gap-2 mt-3">
//         <button type="submit" className="btn btn-primary w-100">
//           {isEdit ? "Update" : "Save"}
//         </button>

//         <button
//           type="button"
//           className="btn btn-secondary w-100"
//           onClick={() => navigate(-1)}
//         >
//           Cancel
//         </button>
//       </div>
//     </div>
//   </form>
// </div>


 <div className="container mt-2">
      <div className="card shadow-sm">
        <div className="card-body">
          <h4 className="text-center mb-3">
            {id ? "Update Record" : "Create Automation "}
          </h4>

          <form onSubmit={handleSubmit}>
            {/* Row 1 */}
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Keyword</label>
                <select
  className="form-control"
  name="keyword"
  value={form.keyword}
  onChange={handleChange}
>
  <option value="">Select Keyword</option>
  {keywordList.map(item => (
    <option key={item.id} value={item.keyword}>
      {item.keyword}
    </option>
  ))}
</select>

              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Action</label>
                <input
                  type="text"
                  name="action"
                  className="form-control"
                  value={form.action}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Row 2 */}
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Application</label>
                <input
                  type="text"
                  name="application"
                  className="form-control"
                  value={form.application}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">MSISDN</label>
                <input
                  type="text"
                  className="form-control"
                  name="msisdn"
                  maxLength={10}
                  value={form.msisdn}
                  onChange={handleChange}
                />
              </div>
            </div>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Emp Id</label>
                <input
                  type="text"
                  name="empId"
                  className="form-control"
                  value={form.empId}
                  onChange={handleChange}
                />
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label">E-mail</label>
                <input
                  type="text"
                  name="emailId"
                  className="form-control"
                  value={form.emailId}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Row 3 */}
            <div className="row">
              

              <div className="col-md-6 mb-3">
                <label className="form-label">Employee Name</label>
                <input
                  type="text"
                  name="empName"
                  className="form-control"
                  value={form.empName}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="d-flex gap-2 mt-3">
              <button type="submit" className="btn btn-primary">
                {id ? "Update" : "Save"}
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navigate("/automationTable")}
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

export default AllowForm;
