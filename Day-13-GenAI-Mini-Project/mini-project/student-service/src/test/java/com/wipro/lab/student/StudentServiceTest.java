package com.wipro.lab.student;

import com.wipro.lab.student.event.StudentEventProducer;
import com.wipro.lab.student.event.StudentRegisteredEvent;
import com.wipro.lab.student.model.Student;
import com.wipro.lab.student.repository.StudentRepository;
import com.wipro.lab.student.service.StudentService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.web.server.ResponseStatusException;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class StudentServiceTest {

    @Mock
    private StudentRepository repository;

    @Mock
    private StudentEventProducer producer;

    @InjectMocks
    private StudentService service;

    private final Student student = new Student("Anil Kumar", "anil@example.com", "CSE");

    @Test
    void registrationSavesAndPublishesEvent() {
        when(repository.save(student)).thenReturn(student);

        service.create(student);

        verify(producer).publish(any(StudentRegisteredEvent.class));
    }

    @Test
    void duplicateEmailIsRejected() {
        when(repository.existsByEmail("anil@example.com")).thenReturn(true);

        assertThrows(ResponseStatusException.class, () -> service.create(student));
        verify(repository, never()).save(any());
        verifyNoInteractions(producer);
    }

    @Test
    void missingStudentGivesError() {
        when(repository.findById(5L)).thenReturn(Optional.empty());

        assertThrows(ResponseStatusException.class, () -> service.findById(5L));
    }
}
