package com.example.demo.Service;

import com.example.demo.Model.Issue;
import com.example.demo.Repository.IssueRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class IssueService {
    private final IssueRepository repo;

    public IssueService(IssueRepository repo) {
        this.repo = repo;
    }

    public List<Issue> findAll() {
        return repo.findAll();
    }

    public Optional<Issue> findById(Long id) {

        return repo.findById(id);
    }

    public Issue getById(Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Issue not found with id " + id));
    }

    public Issue save(Issue e) {
        return repo.save(e);
    }

    public void deleteById(Long id) {
        repo.deleteById(id);
    }

    public Issue saveIssue(Issue dto) throws Exception {

        Issue issue = new Issue();

        issue.setIssueName(dto.getIssueName());
        issue.setSevType(dto.getSevType());
        issue.setIncidentNumber(dto.getIncidentNumber());
        issue.setIssueRelatedTeams(dto.getIssueRelatedTeams());
        issue.setIssueStartTime(String.valueOf(dto.getIssueStartTime()));
        issue.setIssueEndTime(String.valueOf(dto.getIssueEndTime()));
        issue.setShiftPersons(dto.getShiftPerson());
        issue.setIssueResolution(dto.getIssueResolution());
        issue.setIssueRootCause(dto.getIssueRootCause());
        issue.setIssueIdentifiedBy(dto.getIssueIdentifiedBy());
        issue.setIdentifiedTime(dto.getIdentifiedTime());
        issue.setImpactApps(dto.getImpactApps().toString());
        issue.setFileName(dto.getFileName());


        return repo.save(issue);
    }

}
