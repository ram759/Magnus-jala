package com.example.demo.controller;

import com.example.demo.model.Employee;

import com.example.demo.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;


@CrossOrigin(origins = "http://localhost:5174")
@RestController
@RequestMapping("/api/employees")
public class EmployeeController {

    @Autowired
    private EmployeeRepository repository;

    @GetMapping("/search")
    public List<Employee> searchEmployees(
            @RequestParam(required = false, defaultValue = "") String name,
            @RequestParam(required = false, defaultValue = "") String mobile
    ) {
        if (name.isEmpty() && mobile.isEmpty()) {
            return repository.findAll();
        }
        return repository.findByFirstNameContainingIgnoreCaseOrMobileContaining(name, mobile);
    }

    @PostMapping("/save")
    public ResponseEntity<Employee> saveEmployee(@RequestBody Employee employee) {
        Employee savedEmployee = repository.save(employee);
        return ResponseEntity.ok(savedEmployee);
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> deleteEmployee(@PathVariable Long id) {
        repository.deleteById(id);
        return ResponseEntity.ok("Employee deleted successfully!");
    }
}