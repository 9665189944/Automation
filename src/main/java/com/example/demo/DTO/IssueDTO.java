package com.example.demo.DTO;

import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;

@Data
public class IssueDTO {

    private Long id;

    private String issueName;

    private String sevType;    // S1, S2, S3 (dropdown)

    private String incidentNumber;  // starts with INC and 15 digits

    private String issueRelatedTeams;

    private LocalDateTime issueStartTime;

    private LocalDateTime issueEndTime;

    private String shiftPerson;     // dropdown

    private String issueResolution;

    private List<String> impactApps; // multi-select dropdown

    private String issueRootCause;

    private String issueIdentifiedBy;

    private LocalDateTime identifiedTime;

    private String fileName;  // stored file name (Incident)
}
