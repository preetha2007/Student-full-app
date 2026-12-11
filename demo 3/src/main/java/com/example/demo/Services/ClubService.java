
package com.example.demo.Services;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.example.demo.Modal.Club;
import com.example.demo.Repository.ClubRepositary;

@Service
public class ClubService {

    private final ClubRepositary clubRepository;

    public ClubService(ClubRepositary clubRepository) {
        this.clubRepository = clubRepository;
    }

    public List<Club> getAllClubs() {
        return clubRepository.findAll();
    }

    public Club addClub(Club club) {
        return clubRepository.save(club);
    }

    public Optional<Club> getClubById(Long id) {
        return clubRepository.findById(id);
    }

    public Optional<Club> updateClub(Long id, Club updatedClub) {
        return clubRepository.findById(id).map(existingClub -> {
            existingClub.setClubName(updatedClub.getClubName());
            existingClub.setCoordinator(updatedClub.getCoordinator());
            existingClub.setContext(updatedClub.getContext());
            existingClub.setEmail(updatedClub.getEmail());
            existingClub.setCategory(updatedClub.getCategory());

            return clubRepository.save(existingClub);
        });
    }

    public boolean deleteClub(Long id) {
        if (!clubRepository.existsById(id)) {
            return false;
        }

        clubRepository.deleteById(id);
        return true;
    }
}
