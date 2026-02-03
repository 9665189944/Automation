package com.example.demo.Controller;

import com.example.demo.DTO.UserDTO;
import com.example.demo.Model.UserRequest;
import com.example.demo.Service.LdapAuthService;
import com.example.demo.Service.UserService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/users")
@CrossOrigin
public class UserController {

    private final LdapAuthService ldapAuthService;
    private final UserService service;

    public UserController(LdapAuthService ldapAuthService, UserService service) {
        this.ldapAuthService = ldapAuthService;
        this.service = service;
    }


    @GetMapping
    public ResponseEntity<?> getAllUsers() {

        Map<String, Object> result = service.getAllUsers();

        Map<String, Object> response = new HashMap<>();
        response.put("totalCount", result.get("p_ototal_count"));
        response.put("users", result.get("p_olist_user"));
        response.put("message", "SUCCESS");

        return ResponseEntity.ok(response);
    }

    @PostMapping
    public ResponseEntity<?> createUser(@RequestBody UserRequest req) {

        service.createUser(req);
        return ResponseEntity.ok("User created successfully");
    }


//    @PostMapping("/login")
//    public ResponseEntity<?> login(@RequestBody UserRequest request) {
//        try {
////            System.out.println(request.getUserId());
//            UserDTO user = service.login(request.getUserId(), request.getPassword(), 0);
//            return ResponseEntity.ok(user);
//        } catch (Exception e) {
//            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
//                    .body(Map.of("message", e.getMessage()));
//        }
//    }

@PostMapping("/login")
public ResponseEntity<?> login(@RequestBody UserRequest request) {
    try {
        // First, authenticate via LDAP
//        boolean ldapOk = ldapAuthService.authenticate(request.getUserId(), request.getPassword());
//        if (!ldapOk) {
//            throw new RuntimeException("Invalid username or password");
//        }

        // If LDAP succeeds, load user from DB
        UserDTO user = service.login(request.getUserId(), request.getPassword(), 0);

        return ResponseEntity.ok(user);
    } catch (RuntimeException e) {
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                .body(Map.of("message", e.getMessage()));
    } catch (Exception e) {
        // Any other errors
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(Map.of("message", "Something went wrong"));
    }
}

}

