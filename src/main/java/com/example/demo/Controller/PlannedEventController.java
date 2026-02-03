package com.example.demo.Controller;

import com.example.demo.Model.PlannedEvent;
import com.example.demo.Service.PlannedEventService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/planned")
@CrossOrigin
public class PlannedEventController {

    private final PlannedEventService service;

    public PlannedEventController(PlannedEventService service) {
        this.service = service;
    }

    @PostMapping
    public PlannedEvent createPlannedEvent(@RequestBody PlannedEvent event) {
        return service.saveEvent(event);
    }

    @GetMapping
    public List<PlannedEvent> getAllPlannedEvents() {
        return service.getAllEvents();
    }

    @GetMapping("/{id}")
    public PlannedEvent getById(@PathVariable Long id) {
        return service.getById(id);
    }
}
