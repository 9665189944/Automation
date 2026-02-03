package com.example.demo.ServiceImp;

import com.example.demo.DTO.AutomationDto;
import com.example.demo.Model.Automation;
import com.example.demo.Repository.AutomationRepository;
import com.example.demo.Service.AutomationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class AutomationServiceImpl implements AutomationService {

    @Autowired
    private AutomationRepository repository;

    @Override
    public AutomationDto save(AutomationDto dto) {
        Automation entity = mapToEntity(dto);
        Automation saved = repository.save(entity);
        return mapToDto(saved);
    }

    @Override
    public AutomationDto update(Long id, AutomationDto dto) {
        Automation entity = repository.findById(id).orElseThrow(() -> new RuntimeException("Record not found"));
        entity.setKeyword(dto.getKeyword());
        entity.setAction(dto.getAction());
        entity.setApplication(dto.getApplication());
        entity.setMsisdn(dto.getMsisdn());
        entity.setEmpId(dto.getEmpId());
        entity.setEmailId(dto.getEmailId());
        entity.setEmpName(dto.getEmpName());

        return mapToDto(repository.save(entity));
    }

    @Override
    public List<AutomationDto> getAll() {
        return repository.findAll().stream().map(this::mapToDto).collect(Collectors.toList());
    }

    @Override
    public AutomationDto getById(Long id) {
        Automation entity = repository.findById(id).orElseThrow(() -> new RuntimeException("Record not found"));
        return mapToDto(entity);
    }

    @Override
    public String delete(Long id) {
        repository.deleteById(id);
        return "Deleted Successfully";
    }

    // Mapper
    private AutomationDto mapToDto(Automation e) {
        AutomationDto dto = new AutomationDto();
        dto.setId(e.getId());
        dto.setKeyword(e.getKeyword());
        dto.setAction(e.getAction());
        dto.setApplication(e.getApplication());
        dto.setMsisdn(e.getMsisdn());
        dto.setEmpId(e.getEmpId());
        dto.setEmailId(e.getEmailId());
        dto.setEmpName(e.getEmpName());
        return dto;
    }

    private Automation mapToEntity(AutomationDto dto) {
        Automation e = new Automation();
        e.setId(dto.getId());
        e.setKeyword(dto.getKeyword());
        e.setAction(dto.getAction());
        e.setApplication(dto.getApplication());
        e.setMsisdn(dto.getMsisdn());
        e.setEmpId(dto.getEmpId());
        e.setEmailId(dto.getEmailId());
        e.setEmpName(dto.getEmpName());
        return e;
    }
}

