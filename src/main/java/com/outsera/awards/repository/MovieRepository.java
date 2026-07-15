package com.outsera.awards.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.outsera.awards.domain.Movie;

public interface MovieRepository extends JpaRepository<Movie, Long> {

	List<Movie> findByWinnerTrue();
}
