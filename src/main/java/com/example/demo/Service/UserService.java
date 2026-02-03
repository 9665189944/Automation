package com.example.demo.Service;

import com.example.demo.DTO.UserDTO;
import com.example.demo.Model.UserRequest;
import com.example.demo.Repository.UserProcedureRepository;
import com.example.demo.Right.Right;
import com.example.demo.Right.Role;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class UserService {

    private final UserProcedureRepository repo;

    public UserService(UserProcedureRepository repo) {
        this.repo = repo;
    }

    public void createUser(UserRequest req) {

        Map<String, Object> result = repo.createUser(req);

        String errCode = (String) result.get("p_oerr_code");
        String errMsg = (String) result.get("p_oerr_msg");


        if (errCode != null && !"0".equals(errCode)) {
            throw new RuntimeException("User creation failed: " + errMsg);
        }
    }

    public UserDTO login(String username, String password, Integer circleId) {
//        System.out.println(username + "" + password + "" + circleId);
        Map<String, Object> result = repo.callLoginProcedure(username, password, circleId);
        if (result.get("userId") == null) {
            throw new RuntimeException("Invalid username or password");
        }

        String userTypeFromDb = (String) result.get("userType"); // 1=USER, 2=MANAGER, etc.
        Role role = Role.fromUserType(userTypeFromDb);          // Use the fromUserType method in Role enum

// Get rights directly from role
        List<Right> rights = role.getRights();

// Create and return DTO
        UserDTO user = new UserDTO();
        user.setUsername((String) result.get("username"));
        user.setRole(role);
        user.setRights(rights);
//        user.setFirstname((String) result.get("firstname"));
//        System.out.println(user + " User User");
        return user;
    }


    public Map<String, Object> getAllUsers() {

        Map<String, Object> result = repo.fetchAllUsers();

        int errCode = ((Number) result.get("p_oerr_code")).intValue();
        if (errCode != 0) {
            throw new RuntimeException(result.get("p_oerr_msg").toString());
        }

        return result;
    }
}
