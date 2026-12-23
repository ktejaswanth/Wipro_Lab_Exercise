package com.wipro.lab.course;

import com.wipro.lab.course.model.Course;
import com.wipro.lab.course.repository.CourseRepository;
import com.wipro.lab.course.service.CourseService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.web.server.ResponseStatusException;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class CourseServiceTest {

    @Mock
    private CourseRepository repository;

    @InjectMocks
    private CourseService service;

    @Test
    void createsRecord() {
        Course record = new Course("Java Programming", 4);
        when(repository.save(record)).thenReturn(record);

        assertEquals(record, service.create(record));
        verify(repository).save(record);
    }

    @Test
    void missingRecordGivesError() {
        when(repository.findById(5L)).thenReturn(Optional.empty());

        assertThrows(ResponseStatusException.class, () -> service.findById(5L));
    }
}
