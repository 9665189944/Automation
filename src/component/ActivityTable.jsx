import { useEffect, useState } from "react";

const TEMPLATE = [
  {
    id: 1,
    phase: "PRE",
    header: "Pre-Activity before Change Window",
    stepCode: "1.1.a",
    details: "Backup security.xml, resource.xml & TAR",
    server: "172.18.128.176",
    owner: "Middleware Team",
    allowParallel: true
  },
  {
    id: 2,
    phase: "PRE",
    header: "Pre-Activity before Change Window",
    stepCode: "1.1.b",
    details: "Backup security.xml, resource.xml & TAR",
    server: "10.94.202.38",
    owner: "Middleware Team",
    allowParallel: true
  },
  {
    id: 3,
    phase: "DURING",
    header: "Activity During Change Window",
    stepCode: "2.1",
    details: "Stop HTTP Services",
    server: "MFP",
    owner: "Middleware Team",
    allowParallel: false
  },
  {
    id: 4,
    phase: "DURING",
    header: "Activity During Change Window",
    stepCode: "2.2",
    details: "Change DB passwords",
    server: "Oracle",
    owner: "DB Team",
    allowParallel: false
  }
];

function ActivityTable({ requestId, currentUser }) {

  const [phase, setPhase] = useState("PRE");
  const [rows, setRows] = useState([]);

  useEffect(() => {
    const instances = TEMPLATE.map(t => ({
      ...t,
      status: "PENDING",
      maker: null,
      checker: null,
      startTime: null,
      endTime: null,
      totalTime: null
    }));

    setRows(instances);
  }, []);

  const now = () => new Date().toLocaleTimeString();

  const canStart = (row) => {
    if (row.phase !== "DURING") return true;

    const previousSteps = rows
      .filter(r => r.phase === "DURING")
      .filter(r => r.id < row.id);

    return previousSteps.every(s => s.status === "COMPLETED");
  };

  const startStep = (id) => {
    setRows(prev =>
      prev.map(r =>
        r.id === id
          ? {
              ...r,
              status: "IN_PROGRESS",
              maker: currentUser.name,
              startTime: now()
            }
          : r
      )
    );
  };

  const verifyStep = (id) => {
    setRows(prev =>
      prev.map(r =>
        r.id === id
          ? {
              ...r,
              status: "COMPLETED",
              checker: currentUser.name,
              endTime: now(),
              totalTime: "10 min"
            }
          : r
      )
    );
  };

  const reinitiateStep = (id) => {
    setRows(prev =>
      prev.map(r =>
        r.id === id
          ? {
              ...r,
              status: "PENDING",
              maker: null,
              checker: null,
              startTime: null,
              endTime: null,
              totalTime: null
            }
          : r
      )
    );
  };

  const filtered = rows.filter(r => r.phase === phase);

  return (
    <div style={{ padding: 20 }}>
      <h2>Password Change Activity Checklist</h2>
      <p>Request ID: {requestId}</p>
      <p>User: {currentUser.name} ({currentUser.role})</p>

      <PhaseSelector phase={phase} setPhase={setPhase} />

      <table border="1" width="100%" cellPadding="6">
        <thead>
          <tr>
            <th>Sr.No</th>
            <th>Header</th>
            <th>Details</th>
            <th>Owner</th>
            <th>Maker</th>
            <th>Checker</th>
            <th>Start</th>
            <th>End</th>
            <th>Total</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((r, i) => (
            <tr key={r.id}>
              <td>{i + 1}</td>
              <td>{r.header}</td>
              <td>{r.details}<br /><small>{r.server}</small></td>
              <td>{r.owner}</td>
              <td>{r.maker || "-"}</td>
              <td>{r.checker || "-"}</td>
              <td>{r.startTime || "-"}</td>
              <td>{r.endTime || "-"}</td>
              <td>{r.totalTime || "-"}</td>
              <td>{r.status}</td>
              <td>

                {r.status === "PENDING" &&
                 currentUser.role === "MAKER" &&
                 canStart(r) && (
                  <button onClick={() => startStep(r.id)}>Start</button>
                )}

                {r.status === "IN_PROGRESS" &&
                 currentUser.role === "CHECKER" && (
                  <button onClick={() => verifyStep(r.id)}>Verify</button>
                )}

                {(r.status === "FAILED" || r.status === "COMPLETED") && (
                  <button onClick={() => reinitiateStep(r.id)}>Re-initiate</button>
                )}

              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function PhaseSelector({ phase, setPhase }) {
  return (
    <div style={{ marginBottom: 15 }}>
      <button onClick={() => setPhase("PRE")}>Pre-Activity</button>
      <button onClick={() => setPhase("DURING")}>During Activity</button>
      <button onClick={() => setPhase("POST")}>Post Activity</button>
      <button onClick={() => setPhase("ROLLBACK")}>Rollback</button>
    </div>
  );
}

export default ActivityTable;
