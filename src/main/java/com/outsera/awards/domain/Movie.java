package com.outsera.awards.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "movies")
public class Movie {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	@Column(name = "movie_year", nullable = false)
	private Integer year;

	@Column(nullable = false)
	private String title;

	@Column(nullable = false)
	private String studios;

	@Column(nullable = false, length = 2000)
	private String producers;

	@Column(nullable = false)
	private boolean winner;

	protected Movie() {
	}

	public Movie(Integer year, String title, String studios, String producers, boolean winner) {
		this.year = year;
		this.title = title;
		this.studios = studios;
		this.producers = producers;
		this.winner = winner;
	}

	public Long getId() {
		return id;
	}

	public Integer getYear() {
		return year;
	}

	public String getTitle() {
		return title;
	}

	public String getStudios() {
		return studios;
	}

	public String getProducers() {
		return producers;
	}

	public boolean isWinner() {
		return winner;
	}
}
