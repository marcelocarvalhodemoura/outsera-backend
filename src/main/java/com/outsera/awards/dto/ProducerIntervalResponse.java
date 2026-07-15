package com.outsera.awards.dto;

public record ProducerIntervalResponse(
		String producer,
		Integer interval,
		Integer previousWin,
		Integer followingWin
) {
}
