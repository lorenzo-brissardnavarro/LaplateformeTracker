package com.example.demo.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.example.demo.model.Grade;
import java.util.List;

public interface GradeRepository extends JpaRepository<Grade, Long> {
    List<Grade> findByStudentId(Long studentId);
    List<Grade> findByStudentEmail(String email);

    @Query("SELECT ROUND(AVG(grade.value), 2) from Grade grade where grade.student.id = :student_id")
    Double findAverageByStudentId(@Param("student_id") Long student_id);
}
