
package com.example.demo.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.demo.Modal.Club;

public interface ClubRepositary extends JpaRepository<Club, Long> {
}

