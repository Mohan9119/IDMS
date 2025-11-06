package com.intern.internmanagement.service;

import com.intern.internmanagement.model.Batch;
import com.intern.internmanagement.repository.BatchRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Calendar;

@Service
public class BatchService {

    @Autowired
    private BatchRepository batchRepository;

    public Batch createBatch(Batch batch) {
        Calendar calendar = Calendar.getInstance();
        calendar.setTime(batch.getStartDate());
        calendar.add(Calendar.MONTH, 6);
        batch.setEndDate(calendar.getTime());
        return batchRepository.save(batch);
    }
}