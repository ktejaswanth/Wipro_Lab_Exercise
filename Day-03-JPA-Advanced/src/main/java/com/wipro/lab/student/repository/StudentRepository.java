package com.wipro.lab.student.repository;

import com.wipro.lab.student.dto.DepartmentSummary;
import com.wipro.lab.student.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface StudentRepository extends JpaRepository<Student, Long> {

    @Query("SELECT s FROM Student s WHERE s.department.name = :name ORDER BY s.studentName")
    List<Student> findByDepartmentName(@Param("name") String name);

    @Query("SELECT s FROM Student s WHERE s.marks > (SELECT AVG(x.marks) FROM Student x) ORDER BY s.marks DESC")
    List<Student> findAboveAverage();

    @Query("SELECT s FROM Student s WHERE s.address.city = :city")
    List<Student> findByCity(@Param("city") String city);

    @Query("SELECT s FROM Student s JOIN s.courses c WHERE c.title = :title")
    List<Student> findByCourseTitle(@Param("title") String title);

    @Query("""
            SELECT new com.wipro.lab.student.dto.DepartmentSummary(s.department.name, COUNT(s), AVG(s.marks))
            FROM Student s
            GROUP BY s.department.name
            ORDER BY s.department.name
            """)
    List<DepartmentSummary> summariseByDepartment();
}
