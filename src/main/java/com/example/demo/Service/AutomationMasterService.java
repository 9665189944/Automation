package com.example.demo.Service;


import com.example.demo.DTO.AutomationMasterDTO;
import com.example.demo.Model.ShellResponse;

import java.util.List;

public interface AutomationMasterService {
    String save(AutomationMasterDTO dto);
    AutomationMasterDTO update(Long id, AutomationMasterDTO dto);
    List<AutomationMasterDTO> getAll();
    AutomationMasterDTO getById(Long id);
    AutomationMasterDTO getByKeyword(String keyword);
    String delete(Long id);
    ShellResponse runShById(Long id) ;
}

