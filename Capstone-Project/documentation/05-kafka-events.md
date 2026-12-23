# Kafka events

| Topic | Producer | Consumer | Payload |
|-------|----------|----------|---------|
| `student-events` | student-service, after a student is registered | marks-service | `studentId`, `studentName`, `email`, `department` |

On each event marks-service stores the registration and creates a welcome notification. Messages for a student already stored are ignored, because Kafka can deliver a message more than once.
