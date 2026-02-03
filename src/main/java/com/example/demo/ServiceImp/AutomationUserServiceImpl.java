package com.example.demo.ServiceImp;


import com.example.demo.DTO.AutomationUserDTO;
import com.example.demo.Model.AutomationUser;
import com.example.demo.Repository.AutomationUserRepository;
import com.example.demo.Service.AutomationUserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class AutomationUserServiceImpl implements AutomationUserService {

    @Autowired
    private AutomationUserRepository repository;


    @Override
    public AutomationUserDTO save(AutomationUserDTO dto) {

        System.out.println(dto.getPassword() + dto.getUserName() + dto.getServerIp() + "user information");

        AutomationUser entity = mapToEntity(dto);
        AutomationUser saved = repository.save(entity);
        return mapToDto(saved);
    }


    @Override
    public AutomationUserDTO update(Long id, AutomationUserDTO dto) {
        AutomationUser entity = repository.findById(id).orElseThrow(() -> new RuntimeException("Record not found"));
        entity.setServerIp(dto.getServerIp());
        entity.setUserName(dto.getUserName());
        entity.setPassword(dto.getPassword());

        return mapToDto(repository.save(entity));
    }

    @Override
    public List<AutomationUserDTO> getAll() {
        return repository.findAll().stream().map(this::mapToDto).collect(Collectors.toList());
    }

    @Override
    public AutomationUserDTO getById(Long id) {
        return repository.findById(id)
                .map(this::mapToDto)
                .orElseThrow(() -> new RuntimeException("User not found with id: " + id));
    }

    @Override
    public String delete(Long id) {
        return "";
    }

    private AutomationUser mapToEntity(AutomationUserDTO e) {
        AutomationUser dto = new AutomationUser();
        dto.setServerIp(e.getServerIp());
        dto.setUserName(e.getUserName());
        dto.setPassword(e.getPassword());

        return dto;
    }

    private AutomationUserDTO mapToDto(AutomationUser save) {
        AutomationUserDTO dto = new AutomationUserDTO();
        dto.setId(save.getId());
        dto.setServerIp(save.getServerIp());
        dto.setPassword(save.getPassword());
        dto.setUserName(save.getUserName());
        return dto;
    }

}
