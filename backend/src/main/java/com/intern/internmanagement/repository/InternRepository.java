package com.intern.internmanagement.repository;

import com.intern.internmanagement.model.Intern;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Date;

@Repository
public interface InternRepository extends JpaRepository<Intern, Long> {

    long countByDateOfJoiningAndIdCardType(Date dateOfJoining, String idCardType);
}