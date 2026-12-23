package com.wipro.lab.marks.event;

import com.wipro.lab.marks.model.Notification;
import com.wipro.lab.marks.model.Registration;
import com.wipro.lab.marks.repository.NotificationRepository;
import com.wipro.lab.marks.repository.RegistrationRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
public class StudentEventConsumer {

    private static final Logger log = LoggerFactory.getLogger(StudentEventConsumer.class);

    private final RegistrationRepository repository;

    private final NotificationRepository notifications;

    public StudentEventConsumer(RegistrationRepository repository, NotificationRepository notifications) {
        this.repository = repository;
        this.notifications = notifications;
    }

    @KafkaListener(topics = "student-events")
    public void onStudentRegistered(StudentRegisteredEvent event) {
        log.info("Received from student-events: {}", event);
        // Kafka can deliver a message more than once, so skip students already stored
        if (!repository.existsByStudentId(event.studentId())) {
            repository.save(new Registration(event.studentId(), event.studentName(), event.department()));
            notifications.save(new Notification(event.studentId(),
                    "Welcome " + event.studentName() + ", your registration in " + event.department() + " is complete",
                    LocalDateTime.now().withNano(0).toString()));
        }
    }
}
