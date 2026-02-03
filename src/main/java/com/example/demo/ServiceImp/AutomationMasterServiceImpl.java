package com.example.demo.ServiceImp;


import com.example.demo.DTO.AutomationMasterDTO;
import com.example.demo.Model.*;
import com.example.demo.Repository.AutomationMasterRepository;
import com.example.demo.Repository.AutomationMasterRepositoryCustom;
import com.example.demo.Service.AutomationMasterService;
import com.example.demo.Service.RemoteShellRequest;
import com.jcraft.jsch.ChannelExec;
import com.jcraft.jsch.JSch;
import com.jcraft.jsch.Session;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.nio.charset.StandardCharsets;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class AutomationMasterServiceImpl implements AutomationMasterService {

    private final AutomationMasterRepository repo;
    private final AutomationMasterRepositoryCustom masterRepo;


    public AutomationMasterServiceImpl(AutomationMasterRepository repo, AutomationMasterRepositoryCustom masterRepo) {

        this.repo = repo;
        this.masterRepo = masterRepo;

    }


    @Override
    public String save(AutomationMasterDTO dto) {

        Optional<AutomationMaster> duplicate = repo.findExactDuplicate(
                dto.getKeyword(),
                dto.getAction(),
                dto.getApplication(),
                dto.getServerSynonyms(),
                dto.getServerIp(),
                dto.getShPath(),
                dto.getShName(),
                dto.getAtt1(),
                dto.getAtt2()
        );

        if (duplicate.isPresent()) {
            return "Already exists";
        }

        AutomationMaster entity = new AutomationMaster();
        mapToEntity(dto, entity);
        repo.save(entity);
        return "Saved successfully";
    }

    @Override
    public AutomationMasterDTO update(Long id, AutomationMasterDTO dto) {
        AutomationMaster entity = repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Record not found"));
        mapToEntity(dto, entity);
        return mapToDTO(repo.save(entity));
    }

    @Override
    public List<AutomationMasterDTO> getAll() {
//        System.out.println(repo.findAll().stream().map(this::mapToDTO).collect(Collectors.toList()) + "//--------All list Master---///");
        return repo.findAll().stream().map(this::mapToDTO).collect(Collectors.toList());
    }

    @Override
    public AutomationMasterDTO getById(Long id) {
        AutomationMaster entity = repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Record not found"));
        return mapToDTO(entity);
    }

    @Override
    public AutomationMasterDTO getByKeyword(String keyword) {
        AutomationMaster entity = repo.findByKeyword(keyword)
                .orElseThrow(() -> new RuntimeException("Keyword not found"));
        return mapToDTO(entity);
    }

    @Override
    public String delete(Long id) {
        repo.deleteById(id);
        return "Deleted Successfully";
    }

    private AutomationMasterDTO mapToDTO(AutomationMaster entity) {
        AutomationMasterDTO dto = new AutomationMasterDTO();
        dto.setId(entity.getId());
        dto.setKeyword(entity.getKeyword());
        dto.setAction(entity.getAction());
        dto.setApplication(entity.getApplication());
        dto.setServerSynonyms(entity.getServerSynonyms());
        dto.setServerIp(entity.getServerIp());
        dto.setShPath(entity.getShPath());
        dto.setShName(entity.getShName());
        dto.setAtt1(entity.getAtt1());
        dto.setAtt2(entity.getAtt2());
        return dto;
    }

    private void mapToEntity(AutomationMasterDTO dto, AutomationMaster entity) {
        entity.setKeyword(dto.getKeyword());
        entity.setAction(dto.getAction());
        entity.setApplication(dto.getApplication());
        entity.setServerSynonyms(dto.getServerSynonyms());
        entity.setServerIp(dto.getServerIp());
        entity.setShPath(dto.getShPath());
        entity.setShName(dto.getShName());
        entity.setAtt1(dto.getAtt1());
        entity.setAtt2(dto.getAtt2());
    }


    public ShellResponse executeAutomation(String keyword, String action, String serverSynonyms) throws Exception {

        String keyUpper = keyword.toUpperCase(Locale.ROOT);
        String actUpper = action.toUpperCase(Locale.ROOT);
        String srvUpper = serverSynonyms.toUpperCase(Locale.ROOT);
        String msisdn = null;
//        String empUpper = empId.toUpperCase(Locale.ROOT);
//
//        // 1) Validate MSISDN
//        boolean allowed = MasterRepo.isMsisdnAllowed(keyUpper, actUpper, msisdn, empUpper);
//        if (!allowed) {
//            MasterRepo.insertLog(keyUpper, msisdn, actUpper, null, srvUpper, null, null, null, null, null,
//                    "You are not authorized for this Action, Please contact with respective Application Owner");
//
//            return new ShellResponse(403, "", "",
//                    "You are not authorized for this Action, Please contact with respective Application Owner", "");
//        }

        // 2) Load master config
        Optional<AutomationMasterConfig> optCfg = masterRepo.findMasterConfig(keyUpper, actUpper, srvUpper);
        if (optCfg.isEmpty()) {
            masterRepo.insertLog(keyUpper, msisdn, actUpper, null, srvUpper, null, null, null, null, null,
                    "No configuration in SMS_AUTOMATION_MASTER");
            return new ShellResponse(404, "", "", "No configuration found for given KEYWORD/ACTION/SERVER_SYNONYMS", "");
        }
//        System.out.println(optCfg.get() + "response OPTCFG");
//        System.out.println(optCfg.isEmpty() + "response");
        AutomationMasterConfig cfg = optCfg.get();
//        System.out.println(cfg.getAction() + "Action");
//        System.out.println(cfg.getServerIp() + "IP");
//        System.out.println(cfg.getPassword() + "Password");
        // 3) Build SSH requestAutomationMaster entity = optCfg.get();


        RemoteShellRequest sshReq = new RemoteShellRequest();
        sshReq.setHost(cfg.getServerIp());
        sshReq.setPort(22);
        sshReq.setUsername(cfg.getUsername());
        sshReq.setAuthType(RemoteShellRequest.AuthType.PASSWORD);
        sshReq.setPassword(cfg.getPassword());
        sshReq.setPath(cfg.getShPath());
        sshReq.setScriptName(cfg.getShName());
        sshReq.setArgs(Collections.emptyList());
        sshReq.setSudo(false); // flip to true if needed

        ShellResponse shellRes;
        try {
            shellRes = runRemote(sshReq);

            // 4) Log result
            masterRepo.insertLog(keyUpper, msisdn, actUpper, cfg.getApplication(), cfg.getServerSynonyms(), cfg.getServerIp(),
                    cfg.getShPath(), cfg.getShName(), cfg.getAtt1(), cfg.getAtt2(),
                    shellRes.getMessage()
            );

            // 5) Send email if ATT1 is configured
//            try {
//                emailService.sendAutomationResultEmail(cfg.getAtt1(), keyUpper, actUpper, msisdn, srvUpper,
//                        shellRes.getExitCode(), shellRes.getStdout(), shellRes.getStderr(),shellRes.getPath());
//            } catch (Exception mailEx) {
//                // Don't break API because of email failure – just log in DB
//                repo.insertLog(keyUpper, msisdn, actUpper, cfg.getApplication(), cfg.getServerSynonyms(),
//                        cfg.getServerIp(), cfg.getShPath(), cfg.getShName(), cfg.getAtt1(), cfg.getAtt2(),
//                        "Email send error: " + shellRes.getPath());
//            }

        } catch (Exception e) {
            masterRepo.insertLog(keyUpper, msisdn, actUpper, cfg.getApplication(), cfg.getServerSynonyms(), cfg.getServerIp(),
                    cfg.getShPath(), cfg.getShName(), cfg.getAtt1(), cfg.getAtt2(),
                    "Execution error: " + e.getMessage());
            throw e;
        }

        System.out.println(shellRes.getMessage() + "shell res");
        return shellRes;
    }
//

    public ShellResponse runRemote(RemoteShellRequest req) throws Exception {

        JSch jsch = new JSch();

        if (req.getAuthType() == RemoteShellRequest.AuthType.KEY) {
            byte[] keyBytes = req.getPrivateKey().getBytes(StandardCharsets.UTF_8);
            byte[] passphrase = req.getPassphrase() != null
                    ? req.getPassphrase().getBytes(StandardCharsets.UTF_8)
                    : null;
            jsch.addIdentity("key", keyBytes, null, passphrase);
        }

        Session session = jsch.getSession(req.getUsername(), req.getHost(), req.getPort());
        if (req.getAuthType() == RemoteShellRequest.AuthType.PASSWORD) {
            session.setPassword(req.getPassword());
        }

        Properties config = new Properties();
        config.put("StrictHostKeyChecking", "no");
        session.setConfig(config);
        session.connect(15000);

	    /* ===============================
	       1️⃣ RUN MAIN SCRIPT
	       =============================== */

        ChannelExec channel = (ChannelExec) session.openChannel("exec");
        channel.setCommand(buildCommand(req));

        ByteArrayOutputStream scriptOut = new ByteArrayOutputStream();
        ByteArrayOutputStream scriptErr = new ByteArrayOutputStream();

        channel.setOutputStream(scriptOut);
        channel.setErrStream(scriptErr);
        channel.setInputStream(null);
        channel.connect();

        while (!channel.isClosed()) {
            Thread.sleep(100);
        }

        int exitCode = channel.getExitStatus();
        String scriptOutput = scriptOut.toString(StandardCharsets.UTF_8);
        String scriptError = scriptErr.toString(StandardCharsets.UTF_8);

        System.out.println(scriptOutput + "=================================scriptOutput==================");
        channel.disconnect();

	    /* ===============================
	       2️⃣ GET LATEST HTML FILE NAME
	       =============================== */

        String htmlContent = null;


        String htmlPath = extractHtmlPath(scriptOutput);
        System.out.print("======================" + htmlPath + "=====Html Path==========");

       /* ===============================
	           3️⃣ READ HTML FILE CONTENT
	           =============================== */

        if (htmlPath != null) {
            ChannelExec channel3 = (ChannelExec) session.openChannel("exec");
            System.out.println("//////////////////////" + htmlPath + "html Path/////////////////////++");
            channel3.setCommand(
                    "cat " + escape(htmlPath)
            );

            ByteArrayOutputStream htmlData = new ByteArrayOutputStream();
            channel3.setOutputStream(htmlData);
            channel3.setInputStream(null);
            channel3.connect();

            while (!channel3.isClosed()) {
                Thread.sleep(100);
            }

            htmlContent = htmlData.toString(StandardCharsets.UTF_8);

            System.out.println("================================++/" + htmlContent + "/++++====================");
            channel3.disconnect();
        }


        session.disconnect();

        String msg;
        String normalizedOutput = normalizeVerbiage(scriptOutput);


        if (exitCode == 0) {
            if (normalizedOutput == null || normalizedOutput.trim().isEmpty()) {
                msg = " Script executed successfully. No output returned.";
            } else {
                msg = "SUCCESS. Script output: " + normalizedOutput;
            }
        } else {
            if (normalizedOutput == null || normalizedOutput.trim().isEmpty()) {
                msg = "Script execution failed. No output returned.";
            } else {
                msg = "SUCCESS. Script output: " + normalizedOutput;
            }
        }


        return new ShellResponse(
                exitCode,
                normalizeVerbiage(scriptOutput),
                scriptError,
                msg,
                htmlContent
        );
    }

    @Override
    public ShellResponse runShById(Long id) {

        AutomationMaster entity = repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Record not found"));

        try {
            return executeAutomation(
                    entity.getKeyword(),
                    entity.getAction(),
                    entity.getServerSynonyms()
            );
        } catch (Exception e) {
            throw new RuntimeException("Shell execution failed", e);
        }
    }


    private String buildCommand(RemoteShellRequest req) {
        StringBuilder cmd = new StringBuilder();
        if (req.getPath() != null && !req.getPath().isEmpty()) {
            cmd.append("cd ").append(escape(req.getPath())).append(" && ");
        }

        StringBuilder script = new StringBuilder();
        script.append("./").append(escape(req.getScriptName()));
        if (req.getArgs() != null) {
            for (String a : req.getArgs()) {
                script.append(" ").append(escape(a));
            }
        }

        if (req.isSudo()) {
            if (req.getSudoPassword() != null && !req.getSudoPassword().isEmpty()) {
                cmd.append("sudo -S -p '' ").append(script);
            } else {
                cmd.append("sudo ").append(script);
            }
        } else {
            cmd.append(script);
        }

        System.out.println(cmd.toString() + " command sTring");

        return cmd.toString();
    }


    private String escape(String s) {
        if (s == null)
            return "''";
        return "'" + s.replace("'", "'\"'\"'") + "'";
    }

    // Replace HTML <BR> / <br> with newline, like your old Struts action
    private String normalizeVerbiage(String s) {
        if (s == null)
            return null;
        String v = s;
        v = v.replace("<BR>", System.lineSeparator());
        v = v.replace("<br>", System.lineSeparator());
        return v;
    }
//	private String extractExitPath(String output) {
//	    if (output == null) return null;
//
//	    for (String line : output.split("\\R")) {
//	        line = line.trim();
//	        if (line.startsWith("EXIT_PATH=")) {
//	            return line.substring(10).trim();
//	        }
//	    }
//	    return null;
//	}

    private String extractHtmlPath(String scriptOutput) {

        System.out.println(scriptOutput + "Script Out put");
        if (scriptOutput == null)
            return null;

        for (String line : scriptOutput.split("\n")) {
            line = line.trim();

            if (line.startsWith("HTML report written to: ")) {
                String value = line.substring("HTML report written to: ".length()).trim();
                return value.replace("'", "").replace("\"", "");
            }
            if (line.startsWith("EXIT_PATH=")) {
                String value = line.substring("EXIT_PATH=".length()).trim();
                return value.replace("'", "").replace("\"", "");
            }

            if (line.startsWith("HTML REPORT: ")) {
                String value = line.substring("HTML REPORT: ".length()).trim();
                return value.replace("'", "").replace("\"", "");
            }

        }

        return null;
    }


}

