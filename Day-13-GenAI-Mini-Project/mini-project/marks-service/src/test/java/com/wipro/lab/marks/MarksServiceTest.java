package com.wipro.lab.marks;

import com.wipro.lab.marks.client.CourseClient;
import com.wipro.lab.marks.client.StudentClient;
import com.wipro.lab.marks.model.Marks;
import com.wipro.lab.marks.repository.MarksRepository;
import com.wipro.lab.marks.service.MarksService;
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
class MarksServiceTest {

    @Mock
    private MarksRepository repository;

    @Mock
    private StudentClient studentClient;

    @Mock
    private CourseClient courseClient;

    @InjectMocks
    private MarksService service;

    @Test
    void createsRecord() {
        Marks record = new Marks(1L, 1L, 84);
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
