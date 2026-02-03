package com.example.demo.Service;

import org.springframework.ldap.core.LdapTemplate;
import org.springframework.stereotype.Service;

@Service
public class LdapAuthService {

    private final LdapTemplate ldapTemplate;

    public LdapAuthService(LdapTemplate ldapTemplate) {
        this.ldapTemplate = ldapTemplate;
    }

    public boolean authenticate(String username, String password) {
        if (username == null || username.isEmpty() || password == null) {
            return false;
        }
        String filter = "(uid=" + username + ")";
        return ldapTemplate.authenticate("", filter, password);
    }
}
