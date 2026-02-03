package com.example.demo.Controller;


import com.example.demo.DTO.AutomationDto;
import com.example.demo.DTO.AutomationUserDTO;
import com.example.demo.Model.AutomationUser;
import com.example.demo.Service.AutomationUserService;
import jakarta.annotation.Nonnull;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/automationuser")
@CrossOrigin
public class AutomationUserController {

    private final AutomationUserService service;


    public AutomationUserController(AutomationUserService service) {
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<String> create(@Nonnull @RequestBody AutomationUserDTO dto) {
//        System.out.println(dto.getUserName() + dto.getPassword() + dto.getServerIp() + "=====user information========s");
        AutomationUserDTO result = service.save(dto);
        return ResponseEntity.ok("Record Created  Successfully");
    }

    @GetMapping
    public ResponseEntity<List<AutomationUserDTO>> getAll() {
        return ResponseEntity.ok(service.getAll());
    }

    @PutMapping("/{id}")
    public ResponseEntity<String> update(@PathVariable Long id, @RequestBody AutomationUserDTO dto) {
        service.update(id, dto);
        return ResponseEntity.ok("Record Updated Successfully");
    }

    @GetMapping("/{id}")
    public ResponseEntity<AutomationUserDTO> getById(@PathVariable Long id) {
//        System.out.println(service.getById(id) + " Find by id ");
        return ResponseEntity.ok(service.getById(id));
    }
}
