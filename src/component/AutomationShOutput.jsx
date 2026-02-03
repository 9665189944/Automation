import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { CONFIG } from "../config/api";

function AutomationShOutput() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [message, setMessage] = useState("");
  const [htmlContent, setHtmlContent] = useState("");
  const [loading, setLoading] = useState(true);

  const [emails, setEmails] = useState("");
  const [mailSending, setMailSending] = useState(false);
  const [mailStatus, setMailStatus] = useState("");

  useEffect(() => {
    runSh();
    loadMailDetails();
  }, []);

  // 1. Run SH
  const runSh = async () => {
    try {
      const res = await fetch(
        `${CONFIG.BASE_API_URL}api/automationmaster/run-sh/${id}`,
        { method: "POST" }
      );
      const data = await res.json();

      setMessage(data.message || "No message returned");
      setHtmlContent(data.htmlContent || "");
    } catch {
      setMessage("Error running SH file");
    } finally {
      setLoading(false);
    }
  };

  // 2. Find by ID (att1, att2)
  const loadMailDetails = async () => {
    try {
      const res = await fetch(
        `${CONFIG.BASE_API_URL}api/automationmaster/${id}`
      );
      const data = await res.json();

      // prefill emails from att1 & att2
      const mailList = [data.att1, data.att2].filter(Boolean).join(", ");
      setEmails(mailList);
    } catch {
      // ignore, user can still type manually
    }
  };

  // 3. Send Mail
  const sendMail = async () => {
    if (!htmlContent || !emails) {
      setMailStatus("Email address is required");
      return;
    }

    setMailSending(true);
    setMailStatus("");

    try {
      const res = await fetch(
        `${CONFIG.BASE_API_URL}api/automationmaster/send-mail/${id}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            to: emails.split(",").map(e => e.trim()),
            htmlContent,
          }),
        }
      );

      const data = await res.json();
      setMailStatus(data.message || "Mail sent successfully");
    } catch {
      setMailStatus("Failed to send mail");
    } finally {
      setMailSending(false);
    }
  };

  return (
    <div style={{ margin: 30 }}>
      <h3>SH Output</h3>

      <button onClick={() => navigate(-1)}>← Back</button>

      {loading && <p>Running script, please wait...</p>}

      {!loading && (
        <>
           <h4 style={{ marginTop: 20 }}>Send Mail</h4>

              <input
                type="text"
                value={emails}
                onChange={e => setEmails(e.target.value)}
                placeholder="Enter email(s), comma separated"
                style={{
                  width: "100%",
                  padding: 8,
                  marginBottom: 10,
                }}
              />

              <button
                onClick={sendMail}
                disabled={mailSending}
              >
                {mailSending ? "Sending..." : "Send Report via Mail"}
              </button>

              {mailStatus && (
                <p style={{ marginTop: 10 }}>{mailStatus}</p>
              )}
              
          <h4 style={{ marginTop: 20 }}>Execution Message</h4>
          <pre style={{ background: "#f7f7f7", padding: 10 }}>
            {message}
          </pre>

          {htmlContent && (
            <>
              <h4 style={{ marginTop: 30 }}>HTML Report</h4>

              <div
                style={{ border: "1px solid #ccc", padding: 10 }}
                dangerouslySetInnerHTML={{ __html: htmlContent }}
              />

           
            </>
          )}
        </>
      )}
    </div>
  );
}

export default AutomationShOutput;
