package com.wipro.lab.student.service;

import com.wipro.lab.student.dto.DepartmentSummary;
import com.wipro.lab.student.dto.StudentRequest;
import com.wipro.lab.student.model.Course;
import com.wipro.lab.student.model.Department;
import com.wipro.lab.student.model.Student;
import com.wipro.lab.student.repository.CourseRepository;
import com.wipro.lab.student.repository.DepartmentRepository;
import com.wipro.lab.student.repository.StudentRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Set;

@Service
@Transactional(readOnly = true)
public class StudentService {

    private static final Set<String> SORT_FIELDS = Set.of("studentId", "studentName", "marks");

    private final StudentRepository repository;

    private final DepartmentRepository departmentRepository;
    private final CourseRepository courseRepository;

    public StudentService(StudentRepository repository,
                          DepartmentRepository departmentRepository,
                          CourseRepository courseRepository) {
        this.repository = repository;
        this.departmentRepository = departmentRepository;
        this.courseRepository = courseRepository;
    }

    public List<Student> findByDepartment(String name) {
        return repository.findByDepartmentName(name);
    }

    public List<Student> findAboveAverage() {
        return repository.findAboveAverage();
    }

    public List<Student> findByCity(String city) {
        return repository.findByCity(city);
    }

    public List<Student> findByCourse(String title) {
        return repository.findByCourseTitle(title);
    }

    public List<DepartmentSummary> departmentSummary() {
        return repository.summariseByDepartment();
    }

    public List<Department> departments() {
        return departmentRepository.findAll();
    }

    public List<Course> courses() {
        return courseRepository.findAll();
    }

    @Transactional
    public Student add(StudentRequest request) {
        Department department = departmentRepository.findByName(request.department())
                .orElseThrow(() -> notFound("Department " + request.department()));
        Student student = new Student(request.studentName(), request.email(), request.marks());
        student.setDepartment(department);
        student.setAddress(request.address());
        return repository.save(student);
    }

    @Transactional
    public Student enroll(Long studentId, Long courseId) {
        Student student = repository.findById(studentId)
                .orElseThrow(() -> notFound("Student " + studentId));
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> notFound("Course " + courseId));
        student.getCourses().add(course);
        return student;
    }

    private ResponseStatusException notFound(String what) {
        return new ResponseStatusException(HttpStatus.NOT_FOUND, what + " not found");
    }

    public Page<Student> findPage(int page, int size, String sortBy, String direction) {
        String field = SORT_FIELDS.contains(sortBy) ? sortBy : "studentId";
        Sort sort = Sort.by(Sort.Direction.fromOptionalString(direction).orElse(Sort.Direction.ASC), field);
        return repository.findAll(PageRequest.of(Math.max(page, 0), Math.max(size, 1), sort));
    }
}
