-- 1. Students in each department
SELECT department, COUNT(*) AS students
FROM student_service_db.students
GROUP BY department
ORDER BY department;

-- 2. Marks with student name and course title
SELECT s.student_name, c.title, m.score
FROM marks_service_db.marks m
JOIN student_service_db.students s ON s.id = m.student_id
JOIN course_service_db.courses c ON c.id = m.course_id
ORDER BY m.score DESC;

-- 3. Students scoring above the average
SELECT s.student_name, m.score
FROM marks_service_db.marks m
JOIN student_service_db.students s ON s.id = m.student_id
WHERE m.score > (SELECT AVG(score) FROM marks_service_db.marks);

-- 4. Students who have no marks yet
SELECT s.student_name
FROM student_service_db.students s
LEFT JOIN marks_service_db.marks m ON m.student_id = s.id
WHERE m.id IS NULL;
