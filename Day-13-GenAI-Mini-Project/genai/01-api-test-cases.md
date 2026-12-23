# Exercise 1 – REST API test cases with a GenAI assistant

**Prompt:** Generate test cases for a student registration REST API (`/api/students`) with fields studentName, email and department.

| # | Case | Request | Expected | Checked by |
|---|------|---------|----------|------------|
| 1 | Valid registration | POST with all fields | 201 and an id | Postman: Add student |
| 2 | Duplicate e-mail | POST with a used e-mail | 409 | Postman: Duplicate email |
| 3 | Blank name | POST `studentName: ""` | 400 | manual |
| 4 | Bad e-mail | POST `email: "abc"` | 400 | manual |
| 5 | Unknown id | GET `/api/students/999` | 404 | unit test `missingStudentGivesError` |
| 6 | Update | PUT with new department | 200 | Postman: Update student |
| 7 | Event published | POST a student | registration appears in marks-service | Postman: Registrations |

**What I checked:** case 2 did not work in the Day 12 code, which accepted the same e-mail twice. The check was added in the mini project.
