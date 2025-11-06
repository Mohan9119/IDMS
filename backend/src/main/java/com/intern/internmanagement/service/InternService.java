package com.intern.internmanagement.service;

import com.intern.internmanagement.model.Intern;
import com.intern.internmanagement.repository.InternRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.text.SimpleDateFormat;
import java.util.Date;

@Service
public class InternService {

    @Autowired
    private InternRepository internRepository;

    public Intern addIntern(Intern intern) {
        intern.setInternId(generateInternId(intern.getDateOfJoining(), intern.getIdCardType()));
        return internRepository.save(intern);
    }

    private String generateInternId(Date dateOfJoining, String idCardType) {
        SimpleDateFormat sdf = new SimpleDateFormat("yyyyMMdd");
        String dateStr = sdf.format(dateOfJoining);
        long count = internRepository.countByDateOfJoiningAndIdCardType(dateOfJoining, idCardType) + 1;
        String prefix = "TDA";
        if ("Premium".equalsIgnoreCase(idCardType)) {
            prefix = "EMP";
        }
        return prefix + dateStr + "-" + String.format("%03d", count);
    }
}