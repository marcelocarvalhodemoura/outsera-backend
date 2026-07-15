package com.outsera.awards.service;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;
import java.util.TreeSet;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.outsera.awards.domain.Movie;
import com.outsera.awards.dto.AwardIntervalResponse;
import com.outsera.awards.dto.ProducerIntervalResponse;
import com.outsera.awards.repository.MovieRepository;

@Service
public class ProducerAwardIntervalService {

	private final MovieRepository movieRepository;

	public ProducerAwardIntervalService(MovieRepository movieRepository) {
		this.movieRepository = movieRepository;
	}

	@Transactional(readOnly = true)
	public AwardIntervalResponse findAwardIntervals() {
		List<Movie> winners = movieRepository.findByWinnerTrue();
		Map<String, TreeSet<Integer>> winsByProducer = groupWinningYearsByProducer(winners);
		List<ProducerIntervalResponse> intervals = buildConsecutiveIntervals(winsByProducer);

		if (intervals.isEmpty()) {
			return new AwardIntervalResponse(List.of(), List.of());
		}

		int minInterval = intervals.stream()
				.mapToInt(ProducerIntervalResponse::interval)
				.min()
				.orElseThrow();
		int maxInterval = intervals.stream()
				.mapToInt(ProducerIntervalResponse::interval)
				.max()
				.orElseThrow();

		List<ProducerIntervalResponse> min = intervals.stream()
				.filter(interval -> interval.interval() == minInterval)
				.toList();
		List<ProducerIntervalResponse> max = intervals.stream()
				.filter(interval -> interval.interval() == maxInterval)
				.toList();

		return new AwardIntervalResponse(min, max);
	}

	static Map<String, TreeSet<Integer>> groupWinningYearsByProducer(List<Movie> winners) {
		Map<String, TreeSet<Integer>> winsByProducer = new TreeMap<>();

		for (Movie movie : winners) {
			for (String producer : splitProducers(movie.getProducers())) {
				winsByProducer
						.computeIfAbsent(producer, ignored -> new TreeSet<>())
						.add(movie.getYear());
			}
		}

		return winsByProducer;
	}

	static List<ProducerIntervalResponse> buildConsecutiveIntervals(
			Map<String, TreeSet<Integer>> winsByProducer) {
		List<ProducerIntervalResponse> intervals = new ArrayList<>();

		for (Map.Entry<String, TreeSet<Integer>> entry : winsByProducer.entrySet()) {
			List<Integer> years = new ArrayList<>(entry.getValue());
			for (int i = 1; i < years.size(); i++) {
				int previousWin = years.get(i - 1);
				int followingWin = years.get(i);
				intervals.add(new ProducerIntervalResponse(
						entry.getKey(),
						followingWin - previousWin,
						previousWin,
						followingWin
				));
			}
		}

		return intervals;
	}

	static List<String> splitProducers(String producers) {
		if (producers == null || producers.isBlank()) {
			return Collections.emptyList();
		}

		String normalized = producers.replaceAll("(?i)\\s+and\\s+", ",");
		return Arrays.stream(normalized.split(","))
				.map(String::trim)
				.filter(producer -> !producer.isEmpty())
				.collect(Collectors.toList());
	}
}
