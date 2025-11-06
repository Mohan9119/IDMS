package com.intern.internmanagement.controller;

import com.intern.internmanagement.model.Intern;
import com.intern.internmanagement.service.InternService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/interns")
public class InternController {

    @Autowired
    private InternService internService;

    @PostMapping
    public Intern addIntern(@RequestBody Intern intern) {
        return internService.addIntern(intern);
    }

    // Other CRUD operations for interns
}