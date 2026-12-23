package com.wipro.lab.student.service;

import com.wipro.lab.student.exception.DuplicateStudentException;
import com.wipro.lab.student.exception.InvalidMarksException;
import com.wipro.lab.student.exception.StudentNotFoundException;
import com.wipro.lab.student.model.Student;
import com.wipro.lab.student.repository.StudentRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class StudentServiceTest {

    @Mock
    private StudentRepository repository;

    @InjectMocks
    private StudentService service;

    private Student anil;

    @BeforeEach
    void setUp() {
        anil = new Student("Anil Kumar", "CSE", "anil@example.com", 82);
        anil.setStudentId(1L);
    }

    @Test
    void createsStudent() {
        when(repository.existsByEmail("anil@example.com")).thenReturn(false);
        when(repository.save(anil)).thenReturn(anil);

        Student saved = service.add(anil);

        assertEquals("Anil Kumar", saved.getStudentName());
        verify(repository).save(anil);
    }

    @Test
    void doesNotCreateDuplicateStudent() {
        when(repository.existsByEmail("anil@example.com")).thenReturn(true);

        assertThrows(DuplicateStudentException.class, () -> service.add(anil));
        verify(repository, never()).save(any());
    }

    @Test
    void retrievesStudentById() {
        when(repository.findById(1L)).thenReturn(Optional.of(anil));

        Student found = service.findById(1L);

        assertEquals("CSE", found.getDepartment());
        verify(repository).findById(1L);
    }

    @Test
    void throwsWhenStudentNotFound() {
        when(repository.findById(99L)).thenReturn(Optional.empty());

        StudentNotFoundException ex =
                assertThrows(StudentNotFoundException.class, () -> service.findById(99L));

        assertTrue(ex.getMessage().contains("99"));
    }

    @Test
    void deletesStudent() {
        when(repository.findById(1L)).thenReturn(Optional.of(anil));

        service.delete(1L);

        verify(repository, times(1)).delete(anil);
    }

    @Test
    void doesNotDeleteMissingStudent() {
        when(repository.findById(99L)).thenReturn(Optional.empty());

        assertThrows(StudentNotFoundException.class, () -> service.delete(99L));
        verify(repository, never()).delete(any());
    }

    @Test
    void rejectsInvalidMarks() {
        assertThrows(InvalidMarksException.class, () -> service.updateMarks(1L, 101));
        verifyNoInteractions(repository);
    }
}
