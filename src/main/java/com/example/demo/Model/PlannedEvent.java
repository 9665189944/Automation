package com.example.demo.Model;

import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "planned_events")
public class PlannedEvent {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "rfc")
    private String rfc;

    @Column(name = "summary")
    private String summary;

    @Column(name = "raised_by_team")
    private String raisedByTeam;

    @Column(name = "status")
    private String status;

    @Column(name = "demand_id")
    private String demandId;

    @Column(name = "down_time")
    private String downTime;

    @Column(name = "start_date")
    private LocalDateTime startDate;

    @Column(name = "end_date")
    private LocalDateTime endDate;


    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getRfc() {
        return rfc;
    }

    public void setRfc(String rfc) {
        this.rfc = rfc;
    }

    public String getSummary() {
        return summary;
    }

    public void setSummary(String summary) {
        this.summary = summary;
    }

    public String getRaisedByTeam() {
        return raisedByTeam;
    }

    public void setRaisedByTeam(String raisedByTeam) {
        this.raisedByTeam = raisedByTeam;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getDemandId() {
        return demandId;
    }

    public void setDemandId(String demandId) {
        this.demandId = demandId;
    }

    public String getDownTime() {
        return downTime;
    }

    public void setDownTime(String downTime) {
        this.downTime = downTime;
    }

    public LocalDateTime getStartDate() {
        return startDate;
    }

    public void setStartDate(LocalDateTime startDate) {
        this.startDate = startDate;
    }

    public LocalDateTime getEndDate() {
        return endDate;
    }

    public void setEndDate(LocalDateTime endDate) {
        this.endDate = endDate;
    }

    public PlannedEvent(Long id, String rfc, String summary, String raisedByTeam, String status, String demandId, String downTime, LocalDateTime startDate, LocalDateTime endDate) {
        this.id = id;
        this.rfc = rfc;
        this.summary = summary;
        this.raisedByTeam = raisedByTeam;
        this.status = status;
        this.demandId = demandId;
        this.downTime = downTime;
        this.startDate = startDate;
        this.endDate = endDate;
    }

    public PlannedEvent() {

    }
}
