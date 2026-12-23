package com.wipro.lab.student.event;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Component;

@Component
public class StudentEventProducer {

    private static final Logger log = LoggerFactory.getLogger(StudentEventProducer.class);

    private final KafkaTemplate<String, StudentRegisteredEvent> kafkaTemplate;

    public StudentEventProducer(KafkaTemplate<String, StudentRegisteredEvent> kafkaTemplate) {
        this.kafkaTemplate = kafkaTemplate;
    }

    public void publish(StudentRegisteredEvent event) {
        kafkaTemplate.send(KafkaTopicConfig.TOPIC, String.valueOf(event.studentId()), event)
                .whenComplete((result, error) -> {
                    if (error == null) {
                        log.info("Sent to {} (offset {}): {}", KafkaTopicConfig.TOPIC,
                                result.getRecordMetadata().offset(), event);
                    } else {
                        log.error("Could not send event {}", event, error);
                    }
                });
    }
}
