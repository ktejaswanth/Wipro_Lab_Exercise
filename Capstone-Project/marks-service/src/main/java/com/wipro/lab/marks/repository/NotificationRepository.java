package com.wipro.lab.marks.repository;

import com.wipro.lab.marks.model.Notification;
import org.springframework.data.jpa.repository.JpaRepository;

public interface NotificationRepository extends JpaRepository<Notification, Long> {
}
