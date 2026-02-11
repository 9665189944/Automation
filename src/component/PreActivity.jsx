import { useEffect, useState } from "react";
import axios from "axios";

function PreActivity({ requestId }) {

  const preActivitySteps = [
    {
      id: 1,
      stepName: "Backup security.xml",
      serverName: "MFP Server",
      status: "PENDING",
      startTime: null,
      endTime: null
    },
    {
      id: 2,
      stepName: "Backup resource.xml",
      serverName: "MFP Server",
      status: "PENDING",
      startTime: null,
      endTime: null
    },
    {
      id: 3,
      stepName: "Take TAR backup",
      serverName: "ESL Server",
      status: "PENDING",
      startTime: null,
      endTime: null
    },
    {
      id: 4,
      stepName: "Backup Cron jobs",
      serverName: "Orisale",
      status: "PENDING",
      startTime: null,
      endTime: null
    }
  ];

  const [steps, setSteps] = useState(preActivitySteps);
  const [loading, setLoading] = useState(false);

  const loadSteps = async () => {
    const res = await axios.get(
      `/api/password-change/steps/${requestId}/PRE_ACTIVITY`
    );
    setSteps(res.data);
  };


  useEffect(() => {
    loadSteps();
  }, []);

  const startStep = async (id) => {
    await axios.post("/api/password-change/step/start", { stepId: id });
    loadSteps();
  };

  const completeStep = async (id) => {
    await axios.post("/api/password-change/step/complete", { stepId: id });
    loadSteps();
  };

  const failStep = async (id) => {
    const remarks = prompt("Enter failure reason");
    if (!remarks) return;

    await axios.post("/api/password-change/step/fail", {
      stepId: id,
      remarks
    });
    loadSteps();
  };

  const calculateProgress = () => {
    if (!steps.length) return 0;
    const done = steps.filter(s => s.status === "DONE").length;
    return Math.round((done / steps.length) * 100);
  };

  const markPhaseComplete = async () => {
    setLoading(true);
    await axios.post("/api/password-change/phase/complete", { requestId });
    setLoading(false);
    alert("Pre-Activity phase completed");
  };

  const progress = calculateProgress();

  return (
    <div style={styles.container}>
      <h2>Pre-Activity Checklist</h2>
      <p>Request ID: {requestId}</p>

      <ProgressBar percent={progress} />

      <table style={styles.table}>
        <thead>
          <tr>
            <th>Step</th>
            <th>Server</th>
            <th>Status</th>
            <th>Start</th>
            <th>End</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {steps.map(step => (
            <tr key={step.id}>
              <td>{step.stepName}</td>
              <td>{step.serverName}</td>
              <td>{step.status}</td>
              <td>{step.startTime || "-"}</td>
              <td>{step.endTime || "-"}</td>
              <td>
                {step.status === "PENDING" && (
                  <button onClick={() => startStep(step.id)}>Start</button>
                )}

                {step.status === "IN_PROGRESS" && (
                  <>
                    <button onClick={() => completeStep(step.id)}>Done</button>
                    <button onClick={() => failStep(step.id)}>Fail</button>
                  </>
                )}

                {step.status === "DONE" && "✔"}
                {step.status === "FAILED" && "✖"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>


      <button
        disabled={progress !== 100 || loading}
        onClick={markPhaseComplete}
        style={{
          ...styles.completeBtn,
          backgroundColor: progress === 100 ? "#2e7d32" : "#aaa"
        }}
      >
        {loading ? "Processing..." : "Mark Pre-Activity Complete"}
      </button>
    </div>
  );
}

function ProgressBar({ percent }) {
  return (
    <div style={styles.progressOuter}>
      <div style={{ ...styles.progressInner, width: `${percent}%` }}>
        {percent}%
      </div>
    </div>
  );
}

const styles = {
  container: {
    width: "90%",
    margin: "20px auto",
    fontFamily: "Arial"
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "20px"
  },
  progressOuter: {
    border: "1px solid #ccc",
    height: "22px",
    marginTop: "10px",
    width: "100%"
  },
  progressInner: {
    height: "100%",
    background: "#4caf50",
    color: "white",
    textAlign: "center"
  },
  completeBtn: {
    marginTop: "20px",
    padding: "10px 20px",
    color: "white",
    border: "none",
    cursor: "pointer"
  }
};
export default PreActivity;