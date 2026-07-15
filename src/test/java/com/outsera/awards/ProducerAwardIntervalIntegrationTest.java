package com.outsera.awards;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.web.context.WebApplicationContext;

import com.outsera.awards.repository.MovieRepository;

@SpringBootTest
class ProducerAwardIntervalIntegrationTest {

	@Autowired
	private WebApplicationContext webApplicationContext;

	@Autowired
	private MovieRepository movieRepository;

	private MockMvc mockMvc;

	@BeforeEach
	void setUp() {
		mockMvc = MockMvcBuilders.webAppContextSetup(webApplicationContext).build();
	}

	@Test
	void shouldLoadCsvIntoDatabaseOnStartup() {
		assertThat(movieRepository.count()).isGreaterThan(0);
		assertThat(movieRepository.findByWinnerTrue()).isNotEmpty();
	}

	@Test
	void shouldReturnMinAndMaxAwardIntervalsAccordingToProvidedDataset() throws Exception {
		mockMvc.perform(get("/producers/award-intervals")
						.accept(MediaType.APPLICATION_JSON))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.min").isArray())
				.andExpect(jsonPath("$.max").isArray())
				.andExpect(jsonPath("$.min.length()").value(1))
				.andExpect(jsonPath("$.max.length()").value(1))
				.andExpect(jsonPath("$.min[0].producer").value("Joel Silver"))
				.andExpect(jsonPath("$.min[0].interval").value(1))
				.andExpect(jsonPath("$.min[0].previousWin").value(1990))
				.andExpect(jsonPath("$.min[0].followingWin").value(1991))
				.andExpect(jsonPath("$.max[0].producer").value("Matthew Vaughn"))
				.andExpect(jsonPath("$.max[0].interval").value(13))
				.andExpect(jsonPath("$.max[0].previousWin").value(2002))
				.andExpect(jsonPath("$.max[0].followingWin").value(2015));
	}
}
