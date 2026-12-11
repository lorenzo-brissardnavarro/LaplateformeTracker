package com.example.demo.service;
import org.springframework.stereotype.Service;
import com.example.demo.model.Grade;
import java.util.List;
import com.example.demo.repository.GradeRepository;
import com.example.demo.dto.GradeDTO;
import com.example.demo.dto.GradeUpdateDTO;
import com.example.demo.exception.GradeNotFoundException;
import com.example.demo.exception.StudentNotFoundException;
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
        studentRepository.findById(studentId).orElseThrow(() -> new StudentNotFoundException("Aucun étudiant avec l'id : " + studentId));
        return gradeRepository.findByStudentId(studentId);
    }

    public void addGrade(GradeDTO gradeDTO) {
        Grade grade = new Grade();
        grade.setSubject(gradeDTO.getSubject());
        grade.setValue(gradeDTO.getValue());
        Student student = studentRepository.findById(gradeDTO.getStudentId()).orElseThrow(() -> new StudentNotFoundException("Aucun étudiant avec l'id : " + gradeDTO.getStudentId()));
        grade.setStudent(student);
        gradeRepository.save(grade);
    }

    public void updateGrade(Long id, GradeUpdateDTO gradeUpdateDTO) {
        Grade grade = gradeRepository.findById(id).orElseThrow(() -> new GradeNotFoundException("Aucune note avec l'id : " + id));
        grade.setSubject(gradeUpdateDTO.getSubject());
        grade.setValue(gradeUpdateDTO.getValue());
        gradeRepository.save(grade);
    }

    public void deleteById(Long id) {
        Grade grade = gradeRepository.findById(id).orElseThrow(() -> new GradeNotFoundException("Aucune note avec l'id : " + id));
        gradeRepository.delete(grade);
    }

    public List<Grade> getGradesByStudentEmail(String email) {
        Student student = studentRepository.findByEmail(email);
        if (student == null) {
            throw new StudentNotFoundException("Aucun étudiant avec l'email : " + email);
        }
        return gradeRepository.findByStudentEmail(email);
    }

    public Double findAverageByStudentId(Long studentId) {
        Double avg = gradeRepository.findAverageByStudentId(studentId);
        if (avg == null) {
            return 0.0;
        }
        return avg;
    }

    public Double getMyAvg(String email) {
        Student student = studentRepository.findByEmail(email);
        if (student == null) {
            throw new StudentNotFoundException("Aucun étudiant avec l'email : " + email);
        }
        return findAverageByStudentId(student.getId());
    }
}
