package com.wipro.lab.student.event;

import org.apache.kafka.clients.admin.NewTopic;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.kafka.config.TopicBuilder;

@Configuration
public class KafkaTopicConfig {

    public static final String TOPIC = "student-events";

    @Bean
    public NewTopic studentEvents() {
        return TopicBuilder.name(TOPIC).partitions(1).replicas(1).build();
    }
}
