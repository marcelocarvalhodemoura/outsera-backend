package com.outsera.awards.dto;

import java.util.List;

public record AwardIntervalResponse(
		List<ProducerIntervalResponse> min,
		List<ProducerIntervalResponse> max
) {
}
