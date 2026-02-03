import React, { useState } from "react";

function DailyMeeting() {
  const [search, setSearch] = useState("");
  const [selectedSection, setSelectedSection] = React.useState("");


  const data = [
    {
      title: "TMS Applications",
      items: [
        {
          name: "TDS",
          url: "https://tms.vodafoneidea.in/TokensDisplay/login.jsp",
          desc: "Token Display System"
        },
        {
          name: "SM",
          url: "https://tms.vodafoneidea.in/Dashboard/login.jsp",
          desc: "Service Manager Dashboard"
        },
        {
          name: "Operation Module",
          url: "http://tms.vodafoneidea.in/OperationModule/login.jsp",
          desc: "Operations module"
        },
        {
          name: "Token generation",
          url: "https://www.myvi.in/vi-store/generate-token?storeid=470",
          desc: "Token generation"
        }
      ]
    },
    {
      title: "EBAM",
      items: [
        {
          name: "EBAM-1",
          url: "https://10.94.106.1/ECRMBAM/login.do",
          desc: "EBAM- 10.94.106.1"
        },
        {
          name: "EBAM-2",
          url: "https://10.94.106.78/ECRMBAM/login.do",
          desc: "EBAM- 10.94.106.78"
        }
      ]
    },
    {
      title: "PortingPortal",
      items: [
        {
          name: "PortingPortal-1",
          url: "https://sms2.vodafone.in:8443/PortingPortal/logout.do",
          desc: "sms2.vodafone.in:8443"
        },
        {
          name: "PortingPortal-2",
          url: "https://10.94.20.217:8444/PortingPortal/login.do",
          desc: "10.94.20.217:8444"
        }
      ]
    },
    {
      title: "Console Login For SCA & SAG",
      items: [
        {
          name: "Console Login 1",
          url: "https://10.94.136.17:9047/ibm/console/login.do?action=secure",
          desc: "10.94.136.17:9047"
        },
        {
          name: "Console Login 2",
          url: "https://10.94.136.28:9046/ibm/console/login.do?action=secure",
          desc: "10.94.136.28:9046"
        },
        {
          name: "Console Login 3",
          url: "https://10.94.136.27:9043/ibm/console/login.do?action=secure",
          desc: "10.94.136.27:9043"
        },
        {
          name: "Console Login csrfid=-1466742708",
          url: "https://172.18.128.176:9043/ibm/console/login.do?csrfid=-1466742708&action=secure",
          desc: "10.94.136.27:9043"
        },
        {
          name: "Console Login csrfid=-1466742708",
          url: "https://10.94.202.38:9043/ibm/console/login.do?csrfid=-1466742708&action=secure",
          desc: "10.94.136.27:9043"
        }
      ]
    },
    {
      title: "Meetings",
      items: [
        {
          name: "SCA Daily Scrum",
          url: "https://meet.google.com/dia-spys-mus",
          desc: "Daily SCA stand-up"
        },
        {
          name: "CRB Call",
          url: "https://meet.google.com/yiu-dscu-jvh",
          desc: "CRB discussion"
        },
        {
          name: "One Serve",
          url: "https://meet.google.com/udp-kant-tdd",
          desc: "One Serve Daily Standup"
        },
        {
          name: "War Room / FA Bridge",
          url: "https://meet.google.com/jco-vwcq-ams",
          desc: "Incident bridge"
        },
        {
          name: "Dev-Ops Connect For SmartConnect",
          url: "https://meet.google.com/ywg-zhsw-qdc",
          desc: "Dev-Ops Connect For SmartConnect"
        },
        {
          name: "Change Call",
          url: "https://teams.microsoft.com/meet/219504231507?p=sAo1sjrxbBBDhjDYZI",
          desc: ""
        }

      ]
    },
    {
      title: "Tools",
      items: [
        {
          name: "JIRA",
          url: "https://ideacellular.atlassian.net/jira/for-you",
          desc: "Issue tracking"
        },
        {
          name: "Remedy",
          url: "https://vilitsd-smartit.onbmc.com/smartit/app/#/ticket-console",
          desc: "ITSM tickets"
        },
        {
          name: "Web Mail",
          url: "https://fs.vodafoneidea.com/adfs/ls/?wa=wsignin1.0",
          desc: "Official mail"
        }
      ]
    },
    {
      title: "SmartConnect Google Sheet (INC & Roaster)",
      items: [
        {
          name: "INC",
          url: "https://docs.google.com/spreadsheets/d/1kdN5pBiMFBtRcs2b8TV8zkayA3DxbHVl3R_51S5KDUE/edit?gid=223568186#gid=223568186",
          desc: ""
        },
        {
          name: "Roaster",
          url: "https://docs.google.com/spreadsheets/d/1aSNDs233egPLmAxCL9FAVdIYalpfjAkWDiDKighXyiU/edit?gid=2104350156#gid=2104350156",
          desc: ""
        }
      ]
    },
    {
      title: "UI",
      items: [
        {
          name: "Banner UI",
          url: "http://10.94.107.140:9091/SCA_Scroll_Banner/login.html",
          desc: ""
        },
        {
          name: "SCA Hawkeye",
          url: "http://10.94.107.140:8080/monitoringdashboard/report",
          desc: ""
        },
        {
          name: "Tobira",
          url: "https://tobira.vodafoneidea.in/user/signin?url=%2F",
          desc: ""
        },
        {
          name: "RazorPay",
          url: "https://accounts.razorpay.com/auth/?x-country-code=IN",
          desc: ""
        },
        {
          name: "Smart Bridge",
          url: "https://teams.microsoft.com/l/meetup-join/19:meeting_M2Y1NDRkZWEtNDg5NS00YzNhLWI4NmMtMDk4OTBjYWVmYmFk@thread.v2/0?context=%7B%22Tid%22:%22f260df36-bc43-424c-8f44-c85226657b01%22,%22Oid%22:%223a59af82-d48a-4c0a-bf8d-a6edf0929927%22%7D",
          desc: ""
        },
        {
          name: "ARCON PAM",
          url: "https://vipamit.vodafoneidea.com/frmLoginACMO.aspx",
          desc: ""
        },
        {
          name: "Rapid URL",
          url: "https://bpw.vodafoneidea.in/Rapid/loginnonvil.aspx",
          desc: ""
        },
        {
          name: "Demand Portal",
          url: "https://itdemand.vodafoneidea.in/ApplicationPages/Demand_Management.aspx",
          desc: ""
        },
        {
          name: "Update Password",
          url: "https://fs.vodafoneidea.com/adfs/portal/updatepassword/%20Update%20Password",
          desc: ""
        },
        {
          name: "TBO Security, Risk and Compliance Review",
          url: "https://teams.microsoft.com/l/meetup-join/19%3ameeting_NDhkNjkyNGQtZmVlNC00OTE3LWIxNTktYzFjZGEwYmYyZTNk%40thread.v2/0?context=%7b%22Tid%22%3a%22f260df36-bc43-424c-8f44-c85226657b01%22%2c%22Oid%22%3a%22057fe678-4ad5-4a75-a9df-a330e6b2bf6c%22%7d",
          desc: ""
        },
        {
          name: "Web Mpass",
          url: "https://webmpass.vodafoneidea.in/mpass.aspx",
          desc: ""
        },
        {
          name: "MyShare",
          url: "https://myshare.vodafoneidea.com/",
          desc: ""
        },
        {
          name: "Asset Register",
          url: "https://kyndryl-my.sharepoint.com/personal/mukeshkumar_arsul_kyndryl_com/_layouts/15/onedrive.aspx?CT=1755867665462&OR=OWA-NT-Mail&CID=f5efd364-6da8-dca0-b182-78c0afbf8fc2&e=5%3Ae188af8b15934fd0a5dd818c060f8ade&sharingv2=true&fromShare=true&at=9&FolderCTID=0x0120008C6B18F5C682A34DB5EF58BB90DAB74A",
          desc: ""
        },



      ]
    },
  ];

  const filteredData = data
    .map(section => {
      const sectionMatch = section.title
        .toLowerCase()
        .includes(search.toLowerCase());

      return {
        ...section,
        items: section.items.filter(item =>
          sectionMatch ||
          item.name.toLowerCase().includes(search.toLowerCase()) ||
          item.desc.toLowerCase().includes(search.toLowerCase())
        )
      };
    })
    .filter(section => section.items.length > 0)
    .sort((a, b) => {
      if (!selectedSection) return 0;
      if (a.title === selectedSection) return -1;
      if (b.title === selectedSection) return 1;
      return 0;
    });


  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <h1>Dashboard</h1>
        <p>Daily access to apps, meetings and tools</p>
        <input
          type="text"
          placeholder="Search application, meeting, or tool..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={styles.search}
        />
        <select
          value={selectedSection}
          onChange={e => setSelectedSection(e.target.value)}
          style={styles.dropdown}
        >
          <option value="">All Sections</option>
          {data.map((section, i) => (
            <option key={i} value={section.title}>
              {section.title}
            </option>
          ))}
        </select>
      </header>

      <div style={styles.grid}>
        {filteredData.map((section, i) => (
          <div key={i} style={styles.card}>
            <h3 style={styles.cardTitle}>{section.title}</h3>

            {section.items.map((item, idx) => (
              <div
                key={idx}
                style={styles.linkRow}
                onMouseEnter={e =>
                  (e.currentTarget.lastChild.style.opacity = 1)
                }
                onMouseLeave={e =>
                  (e.currentTarget.lastChild.style.opacity = 0)
                }
              >
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  style={styles.link}
                >
                  {item.name}
                </a>

                <span style={styles.tooltip}>{item.desc}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  dropdown: {
    marginTop: "10px",
    padding: "10px 14px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "14px",
    maxWidth: "260px"
  },
  page: {
    minHeight: "100vh",
    background: "#f0f2f5",
    fontFamily: "Arial, sans-serif",
    padding: "20px"
  },
  header: {
    marginBottom: "30px"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "20px"
  },
  card: {
    background: "#ffffff",
    borderRadius: "12px",
    padding: "20px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.05)"
  },
  cardTitle: {
    marginBottom: "15px",
    fontSize: "18px",
    borderBottom: "1px solid #eee",
    paddingBottom: "8px"
  },
  linkRow: {
    position: "relative",
    marginBottom: "10px"
  },
  link: {
    display: "block",
    padding: "10px 12px",
    background: "#f7f9fc",
    borderRadius: "8px",
    textDecoration: "none",
    color: "#333",
    fontSize: "14px"
  },
  tooltip: {
    position: "absolute",
    right: "10px",
    top: "50%",
    transform: "translateY(-50%)",
    background: "#333",
    color: "#fff",
    fontSize: "12px",
    padding: "4px 8px",
    borderRadius: "4px",
    opacity: 0,
    transition: "opacity 0.2s"
  },
  search: {
    marginTop: "12px",
    padding: "10px 14px",
    width: "100%",
    maxWidth: "420px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "14px"
  }

};
export default DailyMeeting;