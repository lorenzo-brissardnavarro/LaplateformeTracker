package com.example.demo.service;
import org.springframework.stereotype.Service;
import com.example.demo.model.Grade;
import java.util.List;
import com.example.demo.repository.GradeRepository;

@Service
public class GradeService {
    
    private final GradeRepository gradeRepository;

    public GradeService(GradeRepository gradeRepository) {
        this.gradeRepository = gradeRepository;
    }

    public List<Grade> getGradesByStudentId(Long studentId) {
        return gradeRepository.findByStudentId(studentId);
    }
}
