USE studentdb_advanced;

SHOW TABLES;

SELECT s.student_name, d.name AS department, a.city, s.marks
FROM students s
JOIN departments d ON d.department_id = s.department_id
JOIN addresses a ON a.address_id = s.address_id
ORDER BY s.student_name;

SELECT s.student_name, c.title
FROM student_courses sc
JOIN students s ON s.student_id = sc.student_id
JOIN courses c ON c.course_id = sc.course_id
ORDER BY s.student_name, c.title;
