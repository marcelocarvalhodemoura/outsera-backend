package com.outsera.awards.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.outsera.awards.dto.AwardIntervalResponse;
import com.outsera.awards.service.ProducerAwardIntervalService;

@RestController
@RequestMapping("/producers")
public class ProducerController {

	private final ProducerAwardIntervalService producerAwardIntervalService;

	public ProducerController(ProducerAwardIntervalService producerAwardIntervalService) {
		this.producerAwardIntervalService = producerAwardIntervalService;
	}

	@GetMapping("/award-intervals")
	public ResponseEntity<AwardIntervalResponse> getAwardIntervals() {
		return ResponseEntity.ok(producerAwardIntervalService.findAwardIntervals());
	}
}
