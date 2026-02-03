package com.example.demo.Repository;

import com.example.demo.Model.UserRequest;
import org.hibernate.dialect.OracleTypes;
import org.springframework.jdbc.core.ColumnMapRowMapper;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.SqlOutParameter;
import org.springframework.jdbc.core.SqlParameter;
import org.springframework.jdbc.core.namedparam.MapSqlParameterSource;
import org.springframework.jdbc.core.simple.SimpleJdbcCall;
import org.springframework.stereotype.Repository;

import java.sql.CallableStatement;
import java.sql.Connection;
import java.sql.Types;
import java.util.HashMap;
import java.util.Map;

@Repository
public class UserProcedureRepository {

    private final JdbcTemplate jdbcTemplate;

    private final SimpleJdbcCall createUserCall;
    private final SimpleJdbcCall listUserCall;

    public UserProcedureRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;

        /* CREATE USER PROCEDURE */
        this.createUserCall = new SimpleJdbcCall(jdbcTemplate)
                .withCatalogName("PKG_TBO_USER")
                .withProcedureName("CREATE_USER")
                .declareParameters(
                        new SqlParameter("p_ifirst_name", Types.VARCHAR),
                        new SqlParameter("p_ilast_name", Types.VARCHAR),
                        new SqlParameter("p_iuser_id", Types.VARCHAR),
                        new SqlParameter("p_iuser_type", Types.VARCHAR),
                        new SqlParameter("p_circle_id", Types.NUMERIC),
                        new SqlParameter("p_icontact_no", Types.VARCHAR),
                        new SqlParameter("p_iemail_id", Types.VARCHAR),
                        new SqlParameter("p_icreated_by", Types.VARCHAR),
                        new SqlParameter("p_iuser_pass", Types.VARCHAR),
                        new SqlOutParameter("p_oerr_code", Types.NUMERIC),
                        new SqlOutParameter("p_oerr_msg", Types.VARCHAR)
                );

        /* LIST USER PROCEDURE */
        this.listUserCall = new SimpleJdbcCall(jdbcTemplate)
                .withCatalogName("PKG_TBO_USER")
                .withProcedureName("LIST_USER")
                .declareParameters(
                        new SqlParameter("p_istart_index", Types.NUMERIC),
                        new SqlParameter("p_iend_index", Types.NUMERIC),
                        new SqlOutParameter("p_ototal_count", Types.NUMERIC),
                        new SqlOutParameter(
                                "p_olist_user",
                                OracleTypes.CURSOR,
                                new ColumnMapRowMapper()
                        ),
                        new SqlOutParameter("p_oerr_code", Types.NUMERIC),
                        new SqlOutParameter("p_oerr_msg", Types.VARCHAR)
                );
    }

    /* ================= CREATE USER ================= */

    public Map<String, Object> createUser(UserRequest req) {

        MapSqlParameterSource in = new MapSqlParameterSource()
                .addValue("p_ifirst_name", req.getFirstName())
                .addValue("p_ilast_name", req.getLastName())
                .addValue("p_iuser_id", req.getUserId())
                .addValue("p_iuser_type", req.getUserType())
                .addValue("p_circle_id", req.getCircleId())
                .addValue("p_icontact_no", req.getContactNo())
                .addValue("p_iemail_id", req.getEmailId())
                .addValue("p_icreated_by", req.getCreatedBy())
                .addValue("p_iuser_pass", req.getPassword());

        return createUserCall.execute(in);
    }

    /* ================= LOGIN VALIDATION ================= */

    public Map<String, Object> callLoginProcedure(
            String username,
            String password,
            Integer circleId
    ) {

        return jdbcTemplate.execute(

                (Connection con) -> {
                    CallableStatement cs = con.prepareCall(
                            "{ call PKG_TBO_USER.GET_LOGIN_VALIDATION(?,?,?,?,?,?,?,?,?,?,?,?,?,?) }"
                    );

                    cs.setString(1, username);
                    cs.setString(2, password);
                    cs.setInt(3, circleId);

                    cs.registerOutParameter(4, Types.VARCHAR);
                    cs.registerOutParameter(5, Types.VARCHAR);
                    cs.registerOutParameter(6, Types.VARCHAR);
                    cs.registerOutParameter(7, Types.VARCHAR);
                    cs.registerOutParameter(8, Types.INTEGER);
                    cs.registerOutParameter(9, Types.INTEGER);
                    cs.registerOutParameter(10, Types.INTEGER);
                    cs.registerOutParameter(11, Types.VARCHAR);
                    cs.registerOutParameter(12, Types.VARCHAR);
                    cs.registerOutParameter(13, Types.INTEGER);
                    cs.registerOutParameter(14, Types.INTEGER);

                    return cs;
                },

                (CallableStatement cs) -> {
                    cs.execute();

                    Map<String, Object> result = new HashMap<>();

                    result.put("username", cs.getString(4));
                    result.put("pkUserId", cs.getString(5));
                    result.put("userType", cs.getString(6));
                    result.put("userId", cs.getString(7));
                    result.put("pwdDays", cs.getInt(8));
                    result.put("pwdAttemptFailed", cs.getInt(9));
                    result.put("errorCode", cs.getInt(10));
                    result.put("errorMessage", cs.getString(11));
                    result.put("loginTime", cs.getString(12));
                    result.put("userCircle", cs.getInt(13));
                    result.put("pwdCount", cs.getInt(14));

                    return result;
                }
        );
    }

    /* ================= LIST ALL USERS ================= */

    public Map<String, Object> fetchAllUsers() {

        Map<String, Object> inParams = new HashMap<>();
        inParams.put("p_istart_index", 1);
        inParams.put("p_iend_index", Integer.MAX_VALUE);

        return listUserCall.execute(inParams);
    }
}
