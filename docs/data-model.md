# Data Model

```mermaid
erDiagram
    EMPLOYEE ||--o{ AVAILABILITY : submits
    EMPLOYEE ||--o{ ASSIGNMENT : works
    SHIFT ||--o{ ASSIGNMENT : "is filled by"
    ASSIGNMENT ||--o{ SWAP_REQUEST : "may have"
    EMPLOYEE {
        int employee_id PK
        string name
        string role
        int max_hours
    }
    AVAILABILITY {
        int availability_id PK
        int employee_id FK
        date work_date
        string period
        boolean can_work
    }
    SHIFT {
        int shift_id PK
        date work_date
        string period
        int hours
        int people_needed
    }
    ASSIGNMENT {
        int assignment_id PK
        int shift_id FK
        int employee_id FK
        string status
    }
    SWAP_REQUEST {
        int swap_id PK
        int assignment_id FK
        int cover_employee_id FK
        string status
    }
```

**Choices worth explaining**

- `ASSIGNMENT` sits between employees and shifts because one shift has many people and one person has many shifts.
- `ASSIGNMENT` should be unique on shift and employee, so nobody is booked twice for the same shift.
- Weekly hours are added up from assignments, not stored, so they can't go out of date.
