# Exercise 2 – Explaining a Spring Boot exception

This error came up while building Day 03:

```
HttpMessageNotWritableException: Could not write JSON: failed to lazily initialize a collection of role:
com.wipro.lab.student.model.Student.courses: could not initialize proxy - no Session
```

**Prompt:** Explain this exception and suggest debugging steps.

**Explanation:** `Student.courses` is a `@ManyToMany` collection, which is loaded lazily by default. The service transaction had already ended when Jackson tried to read the collection to build the JSON, so Hibernate had no session to load it with.

**Debugging steps suggested:**
1. Read the property named in the message (`Student.courses`)
2. Check its fetch type and where the transaction ends
3. Choose a fix: fetch join or `@EntityGraph`, map to a DTO inside the transaction, or fetch eagerly

**Fix used:** `@ManyToMany(fetch = FetchType.EAGER)`, because the collection is small and always returned with the student. After that the city and course queries returned 200.
