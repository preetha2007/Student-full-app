
package com.example.demo.Controller;

import java.util.List;
import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.Modal.Club;
import com.example.demo.Services.ClubService;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api")
public class StudentController {

    private final ClubService studentservice;

    public StudentController(ClubService studentservice) {
        this.studentservice = studentservice;
    }

    // View all clubs
    @GetMapping("/students")
    public ResponseEntity<List<Club>> getAllStudents() {
        return ResponseEntity.ok(studentservice.getAllClubs());
    }

    // View a club by ID
    @GetMapping("/students/{id}")
    public ResponseEntity<Club> getStudentById(@PathVariable Long id) {
        return studentservice.getClubById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Add a club
    @PostMapping("/students")
    public ResponseEntity<Club> addStudent(@RequestBody Club student) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(studentservice.addClub(student));
    }

    // Update a club
    @PutMapping("/students/{id}")
    public ResponseEntity<Club> updateStudent(
            @PathVariable Long id,
            @RequestBody Club student) {

        return studentservice.updateClub(id, student)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Delete a club
    @DeleteMapping("/students/{id}")
    public ResponseEntity<String> deleteStudent(@PathVariable Long id) {

        if (studentservice.deleteClub(id)) {
            return ResponseEntity.ok("Club deleted");
        }

        return ResponseEntity.notFound().build();
    }
}
