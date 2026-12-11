package com.example.demo.service;
import org.springframework.stereotype.Service;
import com.example.demo.repository.StudentRepository;
import com.example.demo.model.Student;
import java.util.List;
import com.example.demo.dto.StudentConnectedDTO;
import com.example.demo.dto.StudentDTO;
import com.example.demo.exception.StudentNotFoundException;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.crypto.password.PasswordEncoder;

@Service
public class StudentService {
    
    private final StudentRepository studentRepository;
    private final PasswordEncoder passwordEncoder;

    public StudentService(StudentRepository studentRepository, PasswordEncoder passwordEncoder) {
        this.studentRepository = studentRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public List<Student> getAllStudents() {
        return studentRepository.findByRole("STUDENT");
    }

    // Method to register a new student
    public Student addStudent(StudentDTO studentDTO) {
        Student student = new Student();

        student.setFirst_name(studentDTO.getFirst_name());
        student.setLast_name(studentDTO.getLast_name());
        student.setAge(studentDTO.getAge());
        student.setEmail(studentDTO.getEmail());
        // Hash the password before saving
        String hashPassword = passwordEncoder.encode(studentDTO.getPassword());
        student.setPassword(hashPassword);
        return studentRepository.save(student);
    }

    public Student updateStudent(Long id, StudentConnectedDTO studentConnectedDTO ) {
        Student student = studentRepository.findById(id).orElseThrow(() -> new StudentNotFoundException("Aucun étudiant avec l'id : " + id));
        student.setFirst_name(studentConnectedDTO.getFirst_name());
        student.setLast_name(studentConnectedDTO.getLast_name());
        student.setAge(studentConnectedDTO.getAge());
        student.setEmail(studentConnectedDTO.getEmail());
        return studentRepository.save(student);
    }

    public void deleteById(Long id) {
        Student student = studentRepository.findById(id).orElseThrow(() -> new StudentNotFoundException("Aucun étudiant avec l'id : " + id));
        studentRepository.delete(student);
    }

    public StudentConnectedDTO getConnectedStudent(String email) {
        Student student = studentRepository.findByEmail(email);
        if (student == null) {
            throw new StudentNotFoundException("Aucun étudiant avec l'email : " + email);
        }
        return new StudentConnectedDTO(student.getFirst_name(), student.getLast_name(), student.getAge(), student.getEmail());
    }

    public Student findByEmail(String email) {
        Student student = studentRepository.findByEmail(email);
        if (student == null) {
            throw new StudentNotFoundException("Aucun étudiant avec l'email : " + email);
        }
        return student;
    }

    public Page<Student> getAllStudents(Pageable pageable) {
        return studentRepository.findByRole("STUDENT", pageable);
    }

}
