//package com.example.demo.Config;
//
//import org.springframework.context.annotation.Bean;
//import org.springframework.context.annotation.Configuration;
//import org.springframework.ldap.core.LdapTemplate;
//import org.springframework.ldap.core.support.LdapContextSource;
//
//@Configuration
//public class LdapConfig {
//
//    @Bean
//    public LdapContextSource contextSource() {
//        LdapContextSource contextSource = new LdapContextSource();
//        contextSource.setUrl("ldap://10.194.151.47:636");
//        contextSource.setBase("DC=inroot,DC=in");
//        contextSource.setUserDn("CN=AGENTICTBO,OU=VIL-Externa-Users,OU=QMM-Migrated User,OU=INROOT Users,DC=inroot,DC=in");
//        contextSource.setPassword("ArcReactor#26");
//        contextSource.setPooled(true);
//        return contextSource;
//    }
//
//    @Bean
//    public LdapTemplate ldapTemplate(LdapContextSource contextSource) {
//        return new LdapTemplate(contextSource);
//    }
//}
