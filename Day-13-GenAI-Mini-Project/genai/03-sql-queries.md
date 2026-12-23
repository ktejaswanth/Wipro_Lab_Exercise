# Exercise 3 – Sample SQL queries

**Prompt:** Write SQL queries for reports over students, courses and marks.

The queries are in [sql-queries.sql](sql-queries.sql). They were run against the mini project data and the output is in [sql-results.txt](sql-results.txt).

| Query | Verified |
|-------|----------|
| Students per department | ECE 1, IT 1 – matches the data entered |
| Marks with names and titles | two rows, highest first |
| Above average | only the score of 91 (average is 87.5) |
| Students without marks | empty, both students have marks |

The joins across the three schemas are only for checking by hand. The services themselves never read each other's tables.
