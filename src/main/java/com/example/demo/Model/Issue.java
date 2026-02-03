package com.example.demo.Model;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "issue")
public class Issue {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "issueName")
    private String issueName;

    @Column(name = "sev_Type")
    private String sevType;

    @Column(name = "incident_Number")
    private String incidentNumber;

    @Column(name = "issue_RelatedTeams")
    private String issueRelatedTeams;

    @Column(name = "issueStartTime")
    private String issueStartTime;

    @Column(name = "issueEndTime")
    private String issueEndTime;

    @Column(name = "shift_Persons")
    private String shiftPersons;

    @Column(name = "issue_Resolution")
    private String issueResolution;

    @Lob
    @Column(name = "impact_apps")
    private String impactApps; // JSON array

    @Column(name = "issueRootCause")
    private String issueRootCause;

    @Column(name = "issueIdentifiedBy")
    private String issueIdentifiedBy;

    @Column(name = "identifiedTime")
    private LocalDateTime identifiedTime;

    @Column(name = "fileName")
    private String fileName;

    public Issue(Long id, String issueName, String sevType, String incidentNumber, String issueRelatedTeams, String issueStartTime, String issueEndTime, String shiftPersons, String issueResolution, String impactApps, String issueRootCause, String issueIdentifiedBy, LocalDateTime identifiedTime, String fileName) {
        this.id = id;
        this.issueName = issueName;
        this.sevType = sevType;
        this.incidentNumber = incidentNumber;
        this.issueRelatedTeams = issueRelatedTeams;
        this.issueStartTime = issueStartTime;
        this.issueEndTime = issueEndTime;
        this.shiftPersons = shiftPersons;
        this.issueResolution = issueResolution;
        this.impactApps = impactApps;
        this.issueRootCause = issueRootCause;
        this.issueIdentifiedBy = issueIdentifiedBy;
        this.identifiedTime = identifiedTime;
        this.fileName = fileName;
    }

    public Issue() {

    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getIssueName() {
        return issueName;
    }

    public void setIssueName(String issueName) {
        this.issueName = issueName;
    }

    public String getSevType() {
        return sevType;
    }

    public void setSevType(String sevType) {
        this.sevType = sevType;
    }

    public String getIncidentNumber() {
        return incidentNumber;
    }

    public void setIncidentNumber(String incidentNumber) {
        this.incidentNumber = incidentNumber;
    }

    public String getIssueRelatedTeams() {
        return issueRelatedTeams;
    }

    public void setIssueRelatedTeams(String issueRelatedTeams) {
        this.issueRelatedTeams = issueRelatedTeams;
    }

    public String getIssueStartTime() {
        return issueStartTime;
    }

    public void setIssueStartTime(String issueStartTime) {
        this.issueStartTime = issueStartTime;
    }

    public String getIssueEndTime() {
        return issueEndTime;
    }

    public void setIssueEndTime(String issueEndTime) {
        this.issueEndTime = issueEndTime;
    }

    public String getShiftPersons() {
        return shiftPersons;
    }

    public void setShiftPersons(String shiftPersons) {
        this.shiftPersons = shiftPersons;
    }

    public String getIssueResolution() {
        return issueResolution;
    }

    public void setIssueResolution(String issueResolution) {
        this.issueResolution = issueResolution;
    }

    public String getImpactApps() {
        return impactApps;
    }

    public void setImpactApps(String impactApps) {
        this.impactApps = impactApps;
    }

    public String getIssueRootCause() {
        return issueRootCause;
    }

    public void setIssueRootCause(String issueRootCause) {
        this.issueRootCause = issueRootCause;
    }

    public String getIssueIdentifiedBy() {
        return issueIdentifiedBy;
    }

    public void setIssueIdentifiedBy(String issueIdentifiedBy) {
        this.issueIdentifiedBy = issueIdentifiedBy;
    }

    public String getFileName() {
        return fileName;
    }

    public void setFileName(String fileName) {
        this.fileName = fileName;
    }

    public LocalDateTime getIdentifiedTime() {
        return identifiedTime;
    }

    public void setIdentifiedTime(LocalDateTime identifiedTime) {
        this.identifiedTime = identifiedTime;
    }


    public void setShiftPerson(String shiftPerson) {
        this.shiftPersons = shiftPerson;
    }

    public String getShiftPerson() {
        return shiftPersons;
    }
}
