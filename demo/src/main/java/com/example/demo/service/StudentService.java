package com.example.demo.service;
import org.springframework.stereotype.Service;
import com.example.demo.repository.StudentRepository;
import com.example.demo.model.Student;
import java.util.List;
import com.example.demo.dto.StudentConnectedDTO;

@Service
public class StudentService {
    
    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    public List<Student> getAllStudents() {
        return studentRepository.findByRole("STUDENT");
    }

    public void deleteById(Long id) {
        studentRepository.deleteById(id);
    }

    public StudentConnectedDTO getConnectedStudent(String email) {
        Student student = studentRepository.findByEmail(email);
        if (student != null) {
            return new StudentConnectedDTO(student.getFirst_name(), student.getLast_name(), student.getAge(), student.getEmail());
        }
        return null;
    }

}
