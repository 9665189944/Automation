package com.example.demo.Service;

import com.example.demo.DTO.AutomationUserDTO;
import com.example.demo.Model.AutomationUser;

import java.util.List;

public interface AutomationUserService {

    AutomationUserDTO save(AutomationUserDTO dto);
    AutomationUserDTO update(Long id, AutomationUserDTO dto);
    List<AutomationUserDTO> getAll();
    AutomationUserDTO getById(Long id);
    String delete(Long id);

}
