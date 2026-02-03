package com.example.demo.Model;


import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Entity
@Table(name="SMS_TBO_SERVER_LOGIN")
public class AutomationUser {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "SERVER_IP")
    private String serverIp;

    @Column(name="USERNAME")
    private String userName;

    @Column(name="PASSWD")
    private String password;


    public AutomationUser() {
    }
}
