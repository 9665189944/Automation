package com.example.demo.ServiceImp;

import com.example.demo.Model.AutomationMaster;
import com.example.demo.Model.AutomationMasterConfig;
import com.example.demo.Repository.AutomationMasterRepositoryCustom;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.Optional;

@Repository
public class AutomationMasterRepositoryImpl implements AutomationMasterRepositoryCustom {

    private final JdbcTemplate jdbc;

    public AutomationMasterRepositoryImpl(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    @Override
    public boolean isMsisdnAllowed(
            String keyword,
            String action,
            String msisdn,
            String empId
    ) {

        String sql = """
                    SELECT COUNT(1)
                    FROM sms_automation_keyword_allowed
                    WHERE KEYWORD = ?
                      AND ACTION = ?
                      AND MSISDN = ?
                      AND EMPID = ?
                """;

        Integer count = jdbc.queryForObject(
                sql,
                Integer.class,
                keyword, action, msisdn, empId
        );

        return count != null && count > 0;
    }

    @Override
    public Optional<AutomationMasterConfig> findMasterConfig(String keyword, String action, String serverSynonyms) {

        String sql = """
                    SELECT sm.KEYWORD, sm.ACTION, sm.APPLICATION, sm.SERVER_SYNONYMS,
                                                                                        sl.SERVER_IP, sm.SH_PATH, sm.SH_NAME, sl.USERNAME, sl.PASSWD, sm.ATT1, sm.ATT2
                                                                                        FROM SMS_AUTOMATION_MASTER sm, SMS_TBO_SERVER_LOGIN sl
                                                                                        WHERE sm.SERVER_IP = sl.SERVER_IP and KEYWORD = ? AND ACTION = ? AND SERVER_SYNONYMS = ?
                """;

        return jdbc.query(sql, new Object[]{keyword, action, serverSynonyms}, rs -> {
            if (rs.next()) {
                AutomationMasterConfig config = mapMaster(rs);

//                System.out.println("USERNAME : " + config.getUsername());
//                System.out.println("PASSWORD : [" + config.getPassword() + "]");
//                System.out.println("ACTION : [" + config.getAction() + "]");
//                System.out.println("ACTION : [" + config.getKeyword() + "]");


                return Optional.of(config);
            }
            return Optional.empty();
        });
    }

    @Override
    public void insertLog(
            String keyword,
            String msisdn,
            String action,
            String application,
            String serverSynonyms,
            String serverIp,
            String shPath,
            String shName,
            String att1,
            String att2,
            String errorMsg
    ) {

        String sql = """
                    INSERT INTO SMS_AUTOMATION_LOGS
                        (KEYWORD, MSISDN, ACTION, APPLICATION,
                         SERVER_SYNONYMS, SERVER_IP, SH_PATH, SH_NAME,
                         ATT1, ATT2, INSERT_DATE, ERROR_MSG)
                    VALUES (?,?,?,?,?,?,?,?,?,?, SYSTIMESTAMP, ?)
                """;

        jdbc.update(
                sql,
                keyword, msisdn, action, application,
                serverSynonyms, serverIp, shPath, shName,
                att1, att2, errorMsg
        );
    }

    private AutomationMasterConfig mapMaster(ResultSet rs) throws SQLException {

        AutomationMasterConfig cfg = new AutomationMasterConfig();
        cfg.setKeyword(rs.getString("KEYWORD"));
        cfg.setAction(rs.getString("ACTION"));
        cfg.setApplication(rs.getString("APPLICATION"));
        cfg.setServerSynonyms(rs.getString("SERVER_SYNONYMS"));
        cfg.setServerIp(rs.getString("SERVER_IP"));
        cfg.setShPath(rs.getString("SH_PATH"));
        cfg.setShName(rs.getString("SH_NAME"));
        cfg.setPassword(rs.getString("PASSWD"));
        cfg.setUsername(rs.getString("USERNAME"));
        cfg.setAtt1(rs.getString("ATT1"));
        cfg.setAtt2(rs.getString("ATT2"));
        return cfg;
    }
}

