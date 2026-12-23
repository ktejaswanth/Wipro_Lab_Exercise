# Database design

One schema per service. Script: [../database/schema.sql](../database/schema.sql)

```mermaid
erDiagram
    students ||--o| app_users : "login for"
    students ||--o{ marks : "has"
    courses ||--o{ marks : "for"
    students ||--o| registrations : "announced as"
    students ||--o{ notifications : "receives"

    students { bigint id PK
        string student_name
        string email
        string department }
    app_users { bigint id PK
        string username
        string password "BCrypt hash"
        string role
        bigint student_id }
    courses { bigint id PK
        string title
        int credits }
    marks { bigint id PK
        bigint student_id
        bigint course_id
        int score }
    registrations { bigint id PK
        bigint student_id
        string student_name
        string department }
    notifications { bigint id PK
        bigint student_id
        string message
        string created_at }
```

Links across schemas (for example `marks.student_id`) are not foreign keys. marks-service checks them by calling the owning service.
