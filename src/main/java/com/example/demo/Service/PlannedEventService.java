package com.example.demo.Service;

import com.example.demo.Model.PlannedEvent;
import com.example.demo.Repository.PlannedEventRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PlannedEventService {

    private final PlannedEventRepository repository;

    public PlannedEventService(PlannedEventRepository repository) {
        this.repository = repository;
    }

    public PlannedEvent saveEvent(PlannedEvent event) {
//        System.out.println(event.getDownTime() + "object info");
        return repository.save(event);
    }

    public List<PlannedEvent> getAllEvents() {
        return repository.findAll();
    }

    public PlannedEvent getById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Planned event not found"));
    }

}
