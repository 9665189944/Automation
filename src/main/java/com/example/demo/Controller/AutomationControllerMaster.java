package com.example.demo.Controller;

import com.example.demo.DTO.AutomationMasterDTO;
import com.example.demo.Model.ShellResponse;
import com.example.demo.Service.AutomationMasterService;
import com.example.demo.ServiceImp.AutomationMasterServiceImpl;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/automationmaster")
@CrossOrigin
public class AutomationControllerMaster {

    private final AutomationMasterService service;



    public AutomationControllerMaster(AutomationMasterService service, AutomationMasterServiceImpl shellService) {
        this.service = service;

    }

    @PostMapping
    public ResponseEntity<String> create(@RequestBody AutomationMasterDTO dto) {
        String result = service.save(dto);
        return ResponseEntity.ok(result);
    }

    @PutMapping("/{id}")
    public ResponseEntity<String> update(@PathVariable Long id, @RequestBody AutomationMasterDTO dto) {
        service.update(id, dto);
        return ResponseEntity.ok("Updated Successfully");
    }

    @GetMapping
    public List<AutomationMasterDTO> getAll() {
        return service.getAll();
    }

    @GetMapping("/{id}")
    public AutomationMasterDTO getById(@PathVariable Long id) {
        return service.getById(id);
    }

    @GetMapping("/keyword/{keyword}")
    public AutomationMasterDTO getByKeyword(@PathVariable String keyword) {
        return service.getByKeyword(keyword);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> delete(@PathVariable Long id) {
        return ResponseEntity.ok(service.delete(id));
    }

    @PostMapping("/run-sh/{id}")
    public ResponseEntity<ShellResponse> runSh(@PathVariable Long id) throws Exception {
        return ResponseEntity.ok(service.runShById(id));
    }



}



