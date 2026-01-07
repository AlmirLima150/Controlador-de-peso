package com.example.weightcontrol.controller;

import com.example.weightcontrol.model.WeightEntry;
import com.example.weightcontrol.service.WeightService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/weights")
@CrossOrigin(origins = "http://localhost:4200") // Allow Angular
public class WeightController {

    @Autowired
    private WeightService service;

    @GetMapping
    public List<WeightEntry> getAll() {
        return service.getAllWeights();
    }

    @PostMapping
    public WeightEntry addWeight(@RequestBody WeightEntry entry) {
        return service.saveWeight(entry);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteWeight(@PathVariable Long id) {
        service.deleteWeight(id);
        return ResponseEntity.ok().build();
    }
}
