package com.example.demo.DTO;

import com.example.demo.Right.Right;
import com.example.demo.Right.Role;

import java.util.List;

public class UserDTO {
    private String username;
    private String firstname;
    private Role role;
    private List<Right> rights;

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }


    public Role getRole() {
        return role;
    }

    public void setRole(Role role) {
        this.role = role;
    }

    public List<Right> getRights() {
        return rights;
    }

    public void setRights(List<Right> rights) {
        this.rights = rights;
    }

    public String getFirstname() {
        return firstname;
    }

    public void setFirstname(String firstname) {
        this.firstname = firstname;
    }
}
