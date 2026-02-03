package com.example.demo.Controller;

import com.example.demo.Model.Issue;
import com.example.demo.Service.FileStorageService;
import com.example.demo.Service.IssueService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.time.LocalDateTime;
import java.util.Collections;
import java.util.List;

@RestController
@RequestMapping("/api/issues")
@CrossOrigin
public class IssueController {

    private final IssueService issueService;

    @Autowired
    private FileStorageService fileStorageService;

    public IssueController(IssueService service) {
        this.issueService = service;
    }

    @GetMapping
    public ResponseEntity<List<Issue>> getAll() {
        return ResponseEntity.ok(issueService.findAll());
    }

    @PostMapping(consumes = "multipart/form-data")
    public ResponseEntity<String> createIssue(
            @RequestPart("issueName") String issueName,
            @RequestPart("sevType") String sevType,
            @RequestPart("incidentNumber") String incidentNumber,
            @RequestPart("issueRelatedTeams") String issueRelatedTeams,
            @RequestPart("issueStartTime") String issueStartTime,
            @RequestPart("issueEndTime") String issueEndTime,
            @RequestPart("shiftPerson") String shiftPerson,
            @RequestPart("issueResolution") String issueResolution,
            @RequestPart("issueRootCause") String issueRootCause,
            @RequestPart("issueIdentifiedBy") String issueIdentifiedBy,
            @RequestPart("identifiedTime") String identifiedTime,
            @RequestPart("impactApps") String impactApps,
            @RequestPart(value = "fileName", required = false) MultipartFile fileName
    ) throws Exception {

        Issue dto = new Issue();

        String filePath = null;
//        System.out.println(fileName + " file is empty or not");

        if (fileName != null) {
            filePath = this.fileStorageService.storeFile(fileName);
//            System.out.println(filePath + "file path");
        }
        dto.setIssueName(issueName);
        dto.setSevType(sevType);
        dto.setIncidentNumber(incidentNumber);
        dto.setIssueRelatedTeams(issueRelatedTeams);
        dto.setIssueStartTime(String.valueOf(LocalDateTime.parse(issueStartTime)));
        dto.setIssueEndTime(String.valueOf(LocalDateTime.parse(issueEndTime)));
        dto.setShiftPerson(shiftPerson);
        dto.setIssueResolution(issueResolution);
        dto.setIssueRootCause(issueRootCause);
        dto.setIssueIdentifiedBy(issueIdentifiedBy);
        dto.setIdentifiedTime(LocalDateTime.parse(identifiedTime));
        dto.setImpactApps(Collections.singletonList(impactApps).toString());
        dto.setFileName(filePath);
        issueService.saveIssue(dto);
        return ResponseEntity.ok("Saved successfully");

    }

    @GetMapping("/{id}")
    public ResponseEntity<Issue> getById(@PathVariable Long id) {

        return issueService.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @PutMapping(value = "/{id}", consumes = "multipart/form-data")
    public ResponseEntity<String> updateIssue(
            @PathVariable Long id,
            @RequestPart("issueName") String issueName,
            @RequestPart("sevType") String sevType,
            @RequestPart("incidentNumber") String incidentNumber,
            @RequestPart("issueRelatedTeams") String issueRelatedTeams,
            @RequestPart("issueStartTime") String issueStartTime,
            @RequestPart("issueEndTime") String issueEndTime,
            @RequestPart("shiftPerson") String shiftPerson,
            @RequestPart("issueResolution") String issueResolution,
            @RequestPart("issueRootCause") String issueRootCause,
            @RequestPart("issueIdentifiedBy") String issueIdentifiedBy,
            @RequestPart("identifiedTime") String identifiedTime,
            @RequestPart("impactApps") String impactApps,
            @RequestPart(value = "fileName", required = false) MultipartFile fileName
    ) throws IOException, IOException {

        Issue existing = issueService.getById(id);
//        System.out.println(fileName + "file put time");
        // delete old file if new uploaded
        if (fileName != null) {
            if (existing.getFileName() != null) {
                File old = new File("uploads/" + existing.getFileName());
                if (old.exists()) old.delete();
            }

            String newName = System.currentTimeMillis() + "_" + fileName.getOriginalFilename();
            Files.copy(fileName.getInputStream(), Paths.get("uploads/" + newName));
            existing.setFileName(newName);
        }

        existing.setIssueName(issueName);
        existing.setImpactApps(impactApps);
        existing.setIssueResolution(issueResolution);
        existing.setSevType(sevType);
        existing.setIssueRootCause(issueRootCause);
        existing.setIssueStartTime(issueStartTime);
        existing.setIssueEndTime(issueEndTime);
        existing.setIssueIdentifiedBy(issueIdentifiedBy);
        existing.setIdentifiedTime(LocalDateTime.parse(identifiedTime));
        existing.setShiftPerson(shiftPerson);
        existing.setIssueRelatedTeams(issueRelatedTeams);
        existing.setIncidentNumber(incidentNumber);
        existing.setIssueRelatedTeams(issueRelatedTeams);

        issueService.save(existing);
        return ResponseEntity.ok("Update successfully");

    }


    @DeleteMapping("/delete/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {

        Issue issue = issueService.getById(id);

        if (issue.getFileName() != null) {
            File f = new File("uploads/" + issue.getFileName());
            if (f.exists()) f.delete();
        }

        issueService.deleteById(id);
        return ResponseEntity.noContent().build();
    }


}
