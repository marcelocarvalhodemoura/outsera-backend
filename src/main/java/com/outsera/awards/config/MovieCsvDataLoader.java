package com.outsera.awards.config;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import com.outsera.awards.domain.Movie;
import com.outsera.awards.repository.MovieRepository;

@Component
public class MovieCsvDataLoader {

	private static final Logger log = LoggerFactory.getLogger(MovieCsvDataLoader.class);
	private static final String CSV_DELIMITER = ";";

	private final MovieRepository movieRepository;
	private final Resource csvResource;

	public MovieCsvDataLoader(
			MovieRepository movieRepository,
			@Value("${app.csv.resource}") Resource csvResource) {
		this.movieRepository = movieRepository;
		this.csvResource = csvResource;
	}

	@EventListener(ApplicationReadyEvent.class)
	@Transactional
	public void loadMovies() throws Exception {
		if (movieRepository.count() > 0) {
			return;
		}

		if (!csvResource.exists()) {
			throw new IllegalStateException("CSV resource not found: " + csvResource);
		}

		try (BufferedReader reader = new BufferedReader(
				new InputStreamReader(csvResource.getInputStream(), StandardCharsets.UTF_8))) {
			String header = reader.readLine();
			if (header == null) {
				throw new IllegalStateException("CSV file is empty: " + csvResource);
			}

			String line;
			int imported = 0;
			while ((line = reader.readLine()) != null) {
				if (line.isBlank()) {
					continue;
				}
				movieRepository.save(parseMovie(line));
				imported++;
			}

			log.info("Imported {} movies from {}", imported, csvResource);
		}
	}

	private Movie parseMovie(String line) {
		String[] columns = line.split(CSV_DELIMITER, -1);
		if (columns.length < 5) {
			throw new IllegalStateException("Invalid CSV row (expected 5 columns): " + line);
		}

		Integer year = Integer.valueOf(columns[0].trim());
		String title = columns[1].trim();
		String studios = columns[2].trim();
		String producers = columns[3].trim();
		boolean winner = "yes".equalsIgnoreCase(columns[4].trim());

		return new Movie(year, title, studios, producers, winner);
	}
}
