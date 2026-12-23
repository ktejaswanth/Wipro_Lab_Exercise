package com.wipro.lab.marks.service;

import com.wipro.lab.marks.client.CourseClient;
import com.wipro.lab.marks.client.StudentClient;
import com.wipro.lab.marks.model.Marks;
import com.wipro.lab.marks.repository.MarksRepository;
import feign.FeignException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class MarksService {

    private final MarksRepository repository;

    private final StudentClient studentClient;
    private final CourseClient courseClient;

    public MarksService(MarksRepository repository, StudentClient studentClient, CourseClient courseClient) {
        this.repository = repository;
        this.studentClient = studentClient;
        this.courseClient = courseClient;
    }

    // ask the owning services whether the student and course exist
    private void checkReferences(Marks marks) {
        try {
            studentClient.findById(marks.getStudentId());
            courseClient.findById(marks.getCourseId());
        } catch (FeignException.NotFound ex) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Unknown student or course");
        } catch (FeignException ex) {
            throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE,
                    "Student or course service is not available, try again later");
        }
    }

    public List<Marks> findAll() {
        return repository.findAll();
    }

    public Marks findById(Long id) {
        return repository.findById(id).orElseThrow(
                () -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Marks " + id + " not found"));
    }

    public Marks create(Marks marks) {
        checkReferences(marks);
        marks.setId(null);
        return repository.save(marks);
    }

    public Marks update(Long id, Marks marks) {
        findById(id);
        checkReferences(marks);
        marks.setId(id);
        return repository.save(marks);
    }

    public void delete(Long id) {
        repository.delete(findById(id));
    }

    public List<Marks> findByStudent(Long studentId) {
        return repository.findByStudentId(studentId);
    }
}
