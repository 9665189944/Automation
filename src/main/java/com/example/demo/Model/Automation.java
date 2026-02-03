package com.example.demo.Model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Setter
@Getter
@Entity
@Table(name = "sms_automation_keyword_allowed")
public class Automation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, name = "KEYWORD")
    private String keyword;

    @Column(name = "ACTION")
    private String action;

    @Column(name = "APPLICATION")
    private String application;

    @Column(name = "MSISDN")
    private String msisdn;

    @Column(name = "EMPID")
    private String empId;

    @Column(name = "EMAILID")
    private String emailId;

    @Column(name = "EMP_NAME")
    private String empName;


    public Automation() {
    }


}
