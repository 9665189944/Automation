package com.example.demo.Service;


import com.example.demo.DTO.AutomationDto;

import java.util.List;

public interface AutomationService {

    AutomationDto save(AutomationDto dto);
    AutomationDto update(Long id, AutomationDto dto);
    List<AutomationDto> getAll();
    AutomationDto getById(Long id);
    String delete(Long id);

}

