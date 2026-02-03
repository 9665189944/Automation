const ACTIVITY_TEMPLATE = [

/* ===================== PRE ACTIVITY ===================== */

{
  id: 1,
  phase: "PRE",
  header: "Pre-Activity before Change Window",
  stepCode: "1",
  details: "",
  server: "",
  owner: "",
  allowParallel: true
},

{
  id: 2,
  phase: "PRE",
  header: "Pre-Activity before Change Window",
  stepCode: "1.1.a",
  details: "Take Back Up - URL of security.xml, resource.xml & Tar",
  server: "DMGR Profile - 172.18.128.176",
  owner: "Middleware Team",
  allowParallel: true
},
{
  id: 3,
  phase: "PRE",
  header: "",
  stepCode: "1.1.b",
  details: "",
  server: "DMGR Profile - 10.94.202.38",
  owner: "Middleware Team",
  allowParallel: true
},

{
  id: 4,
  phase: "PRE",
  header: "",
  stepCode: "1.2.a",
  details: "Take Backup of smartapp_scheduler.properties from ESL",
  server: "ESL - 10.94.202.38",
  owner: "Middleware Team",
  allowParallel: true
},
{
  id: 5,
  phase: "PRE",
  header: "",
  stepCode: "1.2.b",
  details: "",
  server: "ESL - 10.94.202.34",
  owner: "Middleware Team",
  allowParallel: true
},
{
  id: 6,
  phase: "PRE",
  header: "",
  stepCode: "1.2.c",
  details: "",
  server: "ESL - 10.94.202.35",
  owner: "Middleware Team",
  allowParallel: true
},
{
  id: 7,
  phase: "PRE",
  header: "",
  stepCode: "1.2.d",
  details: "",
  server: "ESL - 10.94.201.111",
  owner: "Middleware Team",
  allowParallel: true
},
{
  id: 8,
  phase: "PRE",
  header: "",
  stepCode: "1.2.e",
  details: "",
  server: "ESL - 10.94.201.112",
  owner: "Middleware Team",
  allowParallel: true
},

{
  id: 9,
  phase: "PRE",
  header: "",
  stepCode: "1.3",
  details: "Take Back Up of Cron",
  server: "Orisale - 10.94.206.113",
  owner: "SmartConnect Ops Team",
  allowParallel: true
},

{
  id: 10,
  phase: "PRE",
  header: "",
  stepCode: "1.3.a",
  details: "Backup config files - pass.enc",
  server: "Orisale - 10.94.206.113",
  owner: "SmartConnect Ops Team",
  allowParallel: true
},
{
  id: 11,
  phase: "PRE",
  header: "",
  stepCode: "1.3.b",
  details: "Backup config files - pass.config",
  server: "Orisale - 10.94.206.113",
  owner: "SmartConnect Ops Team",
  allowParallel: true
},

{
  id: 12,
  phase: "PRE",
  header: "",
  stepCode: "1.4",
  details: "Backup Apache files of Hawkeye Monitoring Tool (server.xml)",
  server: "Hawkeye Servers",
  owner: "SmartConnect Ops Team",
  allowParallel: true
},

{
  id: 13,
  phase: "PRE",
  header: "",
  stepCode: "1.5",
  details: "Backup running services of HTTP Server (IHS)",
  server: "172.18.134.23/24/67/68/85",
  owner: "SmartConnect Ops Team",
  allowParallel: true
},

/* ===================== DURING ACTIVITY ===================== */

{
  id: 100,
  phase: "DURING",
  header: "Activity During Change Window",
  stepCode: "2",
  details: "",
  server: "",
  owner: "",
  allowParallel: false
},

{
  id: 101,
  phase: "DURING",
  header: "",
  stepCode: "2.1.a",
  details: "Stop Load Balancer",
  server: "LB Portal",
  owner: "SmartConnect Ops Team",
  allowParallel: false
},

{
  id: 102,
  phase: "DURING",
  header: "",
  stepCode: "2.2.a",
  details: "Stop HTTP Service",
  server: "172.18.134.23",
  owner: "Middleware Team",
  allowParallel: false
},
{
  id: 103,
  phase: "DURING",
  header: "",
  stepCode: "2.2.b",
  details: "Stop HTTP Service",
  server: "172.18.134.24",
  owner: "Middleware Team",
  allowParallel: false
},
{
  id: 104,
  phase: "DURING",
  header: "",
  stepCode: "2.2.c",
  details: "Stop HTTP Service",
  server: "172.18.134.67",
  owner: "Middleware Team",
  allowParallel: false
},
{
  id: 105,
  phase: "DURING",
  header: "",
  stepCode: "2.2.d",
  details: "Stop HTTP Service",
  server: "172.18.134.68",
  owner: "Middleware Team",
  allowParallel: false
},
{
  id: 106,
  phase: "DURING",
  header: "",
  stepCode: "2.2.e",
  details: "Stop HTTP Service",
  server: "172.18.134.85",
  owner: "Middleware Team",
  allowParallel: false
},

{
  id: 107,
  phase: "DURING",
  header: "",
  stepCode: "2.3",
  details: "Stop all JVM on MFP (18 JVM)",
  server: "MFP Console",
  owner: "Middleware Team",
  allowParallel: false
},

{
  id: 108,
  phase: "DURING",
  header: "",
  stepCode: "2.4",
  details: "Stop all JVM on ESL (22 JVM)",
  server: "ESL Console",
  owner: "Middleware Team",
  allowParallel: false
},

{
  id: 109,
  phase: "DURING",
  header: "",
  stepCode: "2.5",
  details: "Stop all Cron Jobs",
  server: "All ESL & Orisale Servers",
  owner: "SmartConnect Ops Team",
  allowParallel: false
},

{
  id: 110,
  phase: "DURING",
  header: "",
  stepCode: "2.6",
  details: "Stop Apache on Hawkeye Server",
  server: "10.94.107.140",
  owner: "SmartConnect Ops Team",
  allowParallel: false
},

{
  id: 111,
  phase: "DURING",
  header: "",
  stepCode: "2.7",
  details: "Change passwords for all 15 Database users",
  server: "Oracle DB",
  owner: "SmartConnect Ops Team",
  allowParallel: false
},

{
  id: 112,
  phase: "DURING",
  header: "",
  stepCode: "2.8",
  details: "Update password for Neogold user",
  server: "Oracle DB",
  owner: "SmartConnect Ops Team",
  allowParallel: false
},

{
  id: 113,
  phase: "DURING",
  header: "",
  stepCode: "2.9",
  details: "ESL WAS password change (NPGDB, Orion_appDB, SCMDB, oneserve)",
  server: "ESL WAS",
  owner: "Middleware Team",
  allowParallel: false
},

{
  id: 114,
  phase: "DURING",
  header: "",
  stepCode: "2.10",
  details: "MFP WAS password change (Datasources)",
  server: "MFP WAS",
  owner: "Middleware Team",
  allowParallel: false
},

{
  id: 115,
  phase: "DURING",
  header: "",
  stepCode: "2.11",
  details: "Sync DMGR",
  server: "DMGR",
  owner: "Middleware Team",
  allowParallel: false
},

{
  id: 116,
  phase: "DURING",
  header: "",
  stepCode: "2.12",
  details: "Start JVM clusters",
  server: "MFP Clusters",
  owner: "Middleware Team",
  allowParallel: false
},

{
  id: 117,
  phase: "DURING",
  header: "",
  stepCode: "2.13",
  details: "Update encrypted password from ESL Scheduler",
  server: "All ESL Servers",
  owner: "SmartConnect Ops Team",
  allowParallel: false
},

{
  id: 118,
  phase: "DURING",
  header: "",
  stepCode: "2.14",
  details: "Unhash all Cron Jobs and update pass.config & pass.enc",
  server: "All Servers",
  owner: "SmartConnect Ops Team",
  allowParallel: false
},

{
  id: 119,
  phase: "DURING",
  header: "",
  stepCode: "2.15",
  details: "Password change for ETL user",
  server: "Orisale - 10.94.206.113",
  owner: "SmartConnect Ops Team",
  allowParallel: false
},

{
  id: 120,
  phase: "DURING",
  header: "",
  stepCode: "2.16",
  details: "Password change for Alerts and Scripts",
  server: "Orisale Server",
  owner: "SmartConnect Ops Team",
  allowParallel: false
},

{
  id: 121,
  phase: "DURING",
  header: "",
  stepCode: "2.17",
  details: "Change password for Monitoring Tool Hawkeye",
  server: "10.94.107.140",
  owner: "SmartConnect Ops Team",
  allowParallel: false
},

{
  id: 122,
  phase: "DURING",
  header: "",
  stepCode: "2.18",
  details: "Start LB or HTTP Services",
  server: "LB Portal / HTTP Servers",
  owner: "Middleware Team",
  allowParallel: false
},

{
  id: 123,
  phase: "DURING",
  header: "",
  stepCode: "2.19",
  details: "DB link creation for Neogold",
  server: "Oracle",
  owner: "SmartConnect Ops Team",
  allowParallel: false
},

{
  id: 124,
  phase: "DURING",
  header: "",
  stepCode: "2.20",
  details: "Change passwords for all OS users",
  server: "All Servers",
  owner: "SmartConnect Ops Team",
  allowParallel: false
},

/* ===================== SANITY ===================== */

{
  id: 200,
  phase: "POST",
  header: "Sanity (Artifact)",
  stepCode: "3",
  details: "",
  server: "",
  owner: "",
  allowParallel: true
},

{
  id: 201,
  phase: "POST",
  header: "",
  stepCode: "3.1",
  details: "Check MFP JVM running",
  server: "MFP Console",
  owner: "SmartConnect Ops Team",
  allowParallel: true
},

{
  id: 202,
  phase: "POST",
  header: "",
  stepCode: "3.2",
  details: "Check MFP HTTP Services running",
  server: "HTTP Servers",
  owner: "SmartConnect Ops Team",
  allowParallel: true
},

{
  id: 203,
  phase: "POST",
  header: "",
  stepCode: "3.3",
  details: "Check ESL JVM running",
  server: "ESL Console",
  owner: "SmartConnect Ops Team",
  allowParallel: true
},

{
  id: 204,
  phase: "POST",
  header: "",
  stepCode: "3.4",
  details: "Check ESL HTTP Services",
  server: "ESL Servers",
  owner: "SmartConnect Ops Team",
  allowParallel: true
},

{
  id: 205,
  phase: "POST",
  header: "",
  stepCode: "3.5",
  details: "Check DB wrong hits",
  server: "Oracle",
  owner: "DBA Team",
  allowParallel: true
},

{
  id: 206,
  phase: "POST",
  header: "",
  stepCode: "3.6",
  details: "Complete application sanity",
  server: "Smart Connect App",
  owner: "SmartConnect Ops Team",
  allowParallel: true
},

{
  id: 207,
  phase: "POST",
  header: "",
  stepCode: "3.7",
  details: "Server level checks",
  server: "All Servers",
  owner: "SmartConnect Ops Team",
  allowParallel: true
},

{
  id: 208,
  phase: "POST",
  header: "",
  stepCode: "3.8",
  details: "Database KPI monitoring",
  server: "Monitoring Tools",
  owner: "SmartConnect Ops Team",
  allowParallel: true
},

/* ===================== ROLLBACK ===================== */

{
  id: 300,
  phase: "ROLLBACK",
  header: "Rollback (If Required)",
  stepCode: "4",
  details: "Follow same steps with old passwords",
  server: "All Servers",
  owner: "SmartConnect Ops Team / Middleware Team",
  allowParallel: false
}

];

export default ACTIVITY_TEMPLATE;
