package com.example.weightcontrol.service;

import com.example.weightcontrol.model.WeightEntry;
import com.example.weightcontrol.repository.WeightRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class WeightService {

    @Autowired
    private WeightRepository repository;

    public List<WeightEntry> getAllWeights() {
        return repository.findAllByOrderByDateDesc();
    }

    @SuppressWarnings("null")
    public WeightEntry saveWeight(WeightEntry entry) {
        return repository.save(entry);
    }

    @SuppressWarnings("null")
    public void deleteWeight(Long id) {
        repository.deleteById(id);
    }
}
