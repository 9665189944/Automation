package com.example.demo.Model;

import jakarta.persistence.*;


@Entity
@Table(name = "SMS_AUTOMATION_MASTER")
public class AutomationMaster {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "KEYWORD")
    private String keyword;
    @Column(name = "ACTION")
    private String action;
    @Column(name = "APPLICATION")
    private String application;
    @Column(name = "SERVER_SYNONYMS")
    private String serverSynonyms;
    @Column(name = "SERVER_IP")
    private String serverIp;
    @Column(name = "SH_PATH")
    private String shPath;
    @Column(name = "SH_NAME")
    private String shName;
    @Column(name = "ATT1")
    private String att1;
    @Column(name = "ATT2")
    private String att2;

    // getters and setters


    public String getKeyword() {
        return keyword;
    }

    public void setKeyword(String keyword) {
        this.keyword = keyword;
    }

    public String getAction() {
        return action;
    }

    public void setAction(String action) {
        this.action = action;
    }

    public String getApplication() {
        return application;
    }

    public void setApplication(String application) {
        this.application = application;
    }

    public String getServerSynonyms() {
        return serverSynonyms;
    }

    public void setServerSynonyms(String serverSynonyms) {
        this.serverSynonyms = serverSynonyms;
    }

    public String getServerIp() {
        return serverIp;
    }

    public void setServerIp(String serverIp) {
        this.serverIp = serverIp;
    }

    public String getShName() {
        return shName;
    }

    public void setShName(String shName) {
        this.shName = shName;
    }

    public String getShPath() {
        return shPath;
    }

    public void setShPath(String shPath) {
        this.shPath = shPath;
    }

    public String getAtt1() {
        return att1;
    }

    public void setAtt1(String att1) {
        this.att1 = att1;
    }

    public String getAtt2() {
        return att2;
    }

    public void setAtt2(String att2) {
        this.att2 = att2;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }



}

