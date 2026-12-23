package com.wipro.lab.marks.event;

import com.wipro.lab.marks.model.Registration;
import com.wipro.lab.marks.repository.RegistrationRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;

@Component
public class StudentEventConsumer {

    private static final Logger log = LoggerFactory.getLogger(StudentEventConsumer.class);

    private final RegistrationRepository repository;

    public StudentEventConsumer(RegistrationRepository repository) {
        this.repository = repository;
    }

    @KafkaListener(topics = "student-events")
    public void onStudentRegistered(StudentRegisteredEvent event) {
        log.info("Received from student-events: {}", event);
        // Kafka can deliver a message more than once, so skip students already stored
        if (!repository.existsByStudentId(event.studentId())) {
            repository.save(new Registration(event.studentId(), event.studentName(), event.department()));
        }
    }
}
