package com.example.demo.service;
import org.springframework.stereotype.Service;
import com.example.demo.model.Grade;
import java.util.List;
import com.example.demo.repository.GradeRepository;
import com.example.demo.dto.GradeDTO;
import com.example.demo.dto.GradeUpdateDTO;
import com.example.demo.repository.StudentRepository;
import com.example.demo.model.Student;

@Service
public class GradeService {
    
    private final GradeRepository gradeRepository;
    private final StudentRepository studentRepository;

    public GradeService(GradeRepository gradeRepository, StudentRepository studentRepository) {
        this.gradeRepository = gradeRepository;
        this.studentRepository = studentRepository;
    }

    public List<Grade> getGradesByStudentId(Long studentId) {
        return gradeRepository.findByStudentId(studentId);
    }

    public void addGrade(GradeDTO gradeDTO) {
        Grade grade = new Grade();
        grade.setSubject(gradeDTO.getSubject());
        grade.setValue(gradeDTO.getValue());
        Student student = studentRepository.findById(gradeDTO.getStudentId()).orElse(null);
        if (student != null) {
            grade.setStudent(student);
        }
        gradeRepository.save(grade);
    }

    public void updateGrade(Long id, GradeUpdateDTO gradeUpdateDTO) {
        Grade grade = gradeRepository.findById(id).orElse(null);
        if (grade != null) {
            grade.setSubject(gradeUpdateDTO.getSubject());
            grade.setValue(gradeUpdateDTO.getValue());
            gradeRepository.save(grade);
        }
    }

    public void deleteById(Long id) {
        gradeRepository.deleteById(id);
    }

    public List<Grade> getGradesByStudentEmail(String email) {
        return gradeRepository.findByStudentEmail(email);
    }
}
