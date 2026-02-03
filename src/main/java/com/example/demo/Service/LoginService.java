package com.example.demo.Service;

import java.util.HashMap;
import java.util.Hashtable;
import java.util.List;
import java.util.Map;
import java.util.Properties;

import javax.naming.Context;
import javax.naming.NamingEnumeration;
import javax.naming.NamingException;
import javax.naming.directory.BasicAttribute;
import javax.naming.directory.DirContext;
import javax.naming.directory.InitialDirContext;
import javax.naming.directory.SearchControls;
import javax.naming.directory.SearchResult;
import javax.naming.ldap.InitialLdapContext;
import javax.naming.ldap.LdapContext;

import com.example.demo.Model.UserRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

//import com.vil.tms.repository.TmsEmployeeValidationRepository;
//import com.vil.tms.vo.TmsEmployeeVO;


@Service
public class LoginService {


    public Map<String, String> getSAMId(String mail, String password) {

        DirContext ctx = null;
        String attrValue = null;
        String result = null;
        Map<String, String> statusMap = new HashMap<>();
        //String mailid = mail;
        String[] temp = mail.split("@");
        mail = temp[0];

        try {
            Properties env = new Properties();
            env.put("java.naming.factory.initial", System.getenv("INROOT_INITIAL_CONTEXT_FACTORY"));
            env.put("java.naming.provider.url", System.getenv("INROOT_AUTH"));
            env.put("java.naming.security.principal", System.getenv("TMS_INROOT_SAMID"));
            env.put("java.naming.security.credentials", System.getenv("TMS_INROOT_PWD"));
            ctx = new InitialDirContext(env);

            //String[] arr= {"userPrincipalName"};
            String[] arr = {System.getenv("INROOT_PRINCIPAL")};
            SearchControls ctls = new SearchControls();
            ctls.setSearchScope(SearchControls.SUBTREE_SCOPE);
            ctls.setReturningAttributes(arr);

            //String base_dn = "OU=INROOT Users,DC=inroot,DC=in";
            String base_dn = System.getenv("INROOT_BASE_DN");
            mail = mail + System.getenv("INROOT_USERNAME_APPEND");

            NamingEnumeration enu = ctx.search(base_dn, System.getenv("INROOT_USER_SEARCH_TYPE") + "=" + mail, ctls);

            SearchResult sr = (SearchResult) enu.next();
            NamingEnumeration attrs = sr.getAttributes().getAll();
            // System.out.println("attrs:: "+attrs);
            //int count=0;
            while (attrs.hasMoreElements()) {
                BasicAttribute attr = (BasicAttribute) attrs.nextElement();
                String attrType = attr.getID();
                System.out.println("TMS | Dashboard | LoginService | getSAMId | attrType:: 1 " + attrType);

                NamingEnumeration vals = attr.getAll();
                //System.out.println("vals:: "+vals);
                while (vals.hasMoreElements()) {
                    attrValue = vals.nextElement().toString();
                    System.out.println("TMS | Dashboard | LoginService | getSAMId | attrValue:: 2 " + attrValue);
                }
            }

            LoginService loginService = new LoginService();
            result = loginService.authenticateLDAPUser(attrValue, password);
            statusMap.put("samid", attrValue);
        } catch (NamingException e) {

            String s = e.toString();
            System.out.println("TMS | Dashboard | LoginService | getSAMId | Exception while logging in user : ** " + mail + " is : " + s);
            if (s.contains("data 52e")) {
                result = "Please enter valid credentials.";
                System.out.println("TMS || Dashboard || LoginService || getSAMId || Reason for 1 :" + mail + "'s exception is :  " + result);
            } else if (s.contains("data 525")) {
                result = ("User Not Found in LDAP Server. Please make sure that your ID is active.");
                System.out.println("TMS || Dashboard || LoginService || getSAMId || Reason for 2: " + mail + "'s exception is :  " + result);
            } else if (s.contains("data 530")) {
                result = ("User is not permitted to login at this time.");
                System.out.println("TMS || Dashboard || LoginService || getSAMId || Reason for 3:  " + mail + "'s exception is :  " + result);
            } else if (s.contains("data 531")) {
                result = ("User is not permitted to logon from this machine.");
                System.out.println("TMS || Dashboard || LoginService || getSAMId || Reason for 4: " + mail + "'s exception is :  " + result);
            } else if (s.contains("data 532")) {
                result = ("Your password has expired. Please change your windows password and try again.");
                System.out.println("TMS || Dashboard || LoginService || getSAMId || Reason for 5: " + mail + "'s exception is :  " + result);
            } else if (s.contains("data 533")) {
                result = ("Your account is disabled. Please contact local IT team.");
                System.out.println("TMS || Dashboard || LoginService || getSAMId || Reason for 6: " + mail + "'s exception is :  " + result);
            } else if (s.contains("data 534")) {
                result = ("Login cannot be granted at this type of machine.");
                System.out.println("TMS || Dashboard || LoginService || getSAMId || Reason for 7: " + mail + "'s exception is :  " + result);
            } else if (s.contains("data 701")) {
                result = ("Your account has expired.Please contact local IT helpdesk.");
                System.out.println("TMS || Dashboard || LoginService || getSAMId || Reason for 8: " + mail + "'s exception is :  " + result);
            } else if (s.contains("data 773")) {
                result = ("User must reset your windows password.");
                System.out.println("TMS || Dashboard || LoginService || getSAMId || Reason for 9: " + mail + "'s exception is :  " + result);
            } else if (s.contains("data 775")) {
                result = ("Your account is locked. Please contact local IT helpdesk.");
                System.out.println("TMS || Dashboard || LoginService || getSAMId || Reason for 10: " + mail + "'s exception is :  " + result);
            } else {
                result = "Failed";
                System.out.println("TMS | Dashboard | LoginService | getSAMId | status from Inroot 11 : " + result);
            }
        } catch (Exception e) {
            try {
                ctx.close();
            } catch (Exception e1) {
                e1.printStackTrace();
            }
        } finally {
            try {
                ctx.close();
            } catch (Exception e) {
                e.printStackTrace();
            }
        }
        statusMap.put("status", result);
        statusMap.put("domainID", attrValue);

        return statusMap;
    }

    @SuppressWarnings({"unchecked", "rawtypes"})
    public String authenticateLDAPUser(String username, String password) {
        System.out.println("TMS | Dashboard | LoginService | authenticateLDAPUser -Begin " + username);
        String result = "";
        Hashtable env = new Hashtable();
        String userid = username;

        String PRO_URL = System.getenv("INROOT_AUTH");


        String INI_CON_FACT = System.getenv("INROOT_INITIAL_CONTEXT_FACTORY");
        String SEC_AUTH = System.getenv("INROOT_SECURITY_AUTHENTICATION");

        // passing all those parameter to hash table
        env.put(Context.INITIAL_CONTEXT_FACTORY, INI_CON_FACT);
        env.put(Context.SECURITY_AUTHENTICATION, SEC_AUTH);
        env.put(Context.SECURITY_PRINCIPAL, userid);
        env.put(Context.SECURITY_CREDENTIALS, password);
        env.put(Context.PROVIDER_URL, PRO_URL);
        LdapContext ctx = null;
        try {

            ctx = new InitialLdapContext(env, null);// LDAP Authentication is done is this call
            result = "Success";
            System.out.println("TMS | Dashboard | LoginService | Success from Inroot for userID : " + userid);
        } catch (NamingException ne) {
            String s = ne.toString();
            System.out.println("TMS | Dashboard | LoginService | Exception while logging in user : " + userid + " is 1 : " + s);
            if (s.contains("data 52e")) {
                result = "Please enter valid credentials.";
                System.out.println("TMS || Dashboard || LoginService || Reason for " + userid + "'s exception is 2 :  " + result);
            } else if (s.contains("data 525")) {
                result = ("User Not Found in LDAP Server. Please make sure that your ID is active.");
                System.out.println("TMS || Dashboard || LoginService || Reason for " + userid + "'s exception is 3 :  " + result);
            } else if (s.contains("data 530")) {
                result = ("User is not permitted to login at this time.");
                System.out.println("TMS || Dashboard || LoginService || Reason for " + userid + "'s exception is 4 :  " + result);
            } else if (s.contains("data 531")) {
                result = ("User is not permitted to logon from this machine.");
                System.out.println("TMS || Dashboard || LoginService || Reason for " + userid + "'s exception is 5 :  " + result);
            } else if (s.contains("data 532")) {
                result = ("Your password has expired. Please change your windows password and try again.");
                System.out.println("TMS || Dashboard || LoginService || Reason for " + userid + "'s exception is 6 :  " + result);
            } else if (s.contains("data 533")) {
                result = ("Your account is disabled. Please contact local IT team.");
                System.out.println("TMS || Dashboard || LoginService || Reason for " + userid + "'s exception is 7 :  " + result);
            } else if (s.contains("data 534")) {
                result = ("Login cannot be granted at this type of machine.");
                System.out.println("TMS || Dashboard || LoginService || Reason for " + userid + "'s exception is 8 :  " + result);
            } else if (s.contains("data 701")) {
                result = ("Your account has expired.Please contact local IT helpdesk.");
                System.out.println("TMS || Dashboard || LoginService || Reason for " + userid + "'s exception is 9 :  " + result);
            } else if (s.contains("data 773")) {
                result = ("User must reset your windows password.");
                System.out.println("TMS || Dashboard || LoginService || Reason for " + userid + "'s exception is 10 :  " + result);
            } else if (s.contains("data 775")) {
                result = ("Your account is locked. Please contact local IT helpdesk.");
                System.out.println("TMS || Dashboard || LoginService || Reason for " + userid + "'s exception is 11 :  " + result);
            } else {
                result = "Failed";
            }
        } catch (Exception e) {
            try {
                ctx.close();
            } catch (Exception e1) {
                System.out.println("TMS || Dashboard || LoginService || Closing LDAP Catch block Exception: " + e1);
                e1.printStackTrace();
            }
        } finally {
            try {
                ctx.close();
            } catch (Exception e1) {
                System.out.println("TMS | Dashboard | LoginService | finally block Exception: " + e1);
                e1.printStackTrace();
            }
        }
        System.out.println("TMS | Dashboard | LoginService | authenticateLDAPUser - End: " + username);
        return result;
    }

//    public UserRequest validateTmsEmployee(String storeId, String empId) {
//
//        String[] temp = empId.split("@");
//        empId = temp[0];
//
//        UserRequest tmsEmployeeVO=tmsEmployeeValidationRepository.validateEmployee(storeId,empId.toLowerCase());
//
//        return tmsEmployeeVO;
//
//    }
//
//    public String authenticateManager(String username, String password) {
//        // TODO Auto-generated method stub
//        String status=null;
//        String dbUsername = tmsEmployeeValidationRepository.validateManager(username,password);
//        if(null != dbUsername && dbUsername.equals(username)) {
//            status="Success";
//        }else {
//            status="Please enter valid credentials.";
//        }
//        return status;
//    }
//
//    public List<UserRequest> getManagerStoreIdList(String empId){
//
//        String[] temp = empId.split("@");
//        empId = temp[0];
//
//        List<UserRequest> tmsEmployeeVO=tmsEmployeeValidationRepository.getManagerStoreIdList(empId.toLowerCase());
//
//        return tmsEmployeeVO;
//    }
//
//
//    public void saveUserLoggingData(String username, String storeId, String logging_Status, String sessionID, String remoteIP  ) {
//
//        tmsEmployeeValidationRepository.saveUserLoggingData(username, storeId, logging_Status, sessionID, remoteIP );
//    }
//
//
//    public void updateUserLogoutData(String username,  String sessionID  ) {
//
//        tmsEmployeeValidationRepository.updateUserLogoutData(username, sessionID );}


}
