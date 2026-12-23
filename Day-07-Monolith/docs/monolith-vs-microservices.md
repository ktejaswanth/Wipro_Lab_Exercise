# Monolithic vs microservices architecture

| Point | Monolith | Microservices |
|-------|----------|---------------|
| Deployment | one application | each service is deployed on its own |
| Database | one shared database | one database or schema per service |
| Communication | method calls inside one JVM | HTTP (REST) or messages over the network |
| Scaling | the whole application is scaled | only the busy service is scaled |
| Failure | one bad module can stop everything | a failure can be contained to one service |
| Technology | one stack | each service may use a different stack |
| Testing and debugging | simple, one process | harder, needs logs and tracing across services |
| Transactions | normal database transactions | distributed, usually eventual consistency |
| Good for | small teams and small applications | large systems with several teams |

For this Student Management System the monolith is easier to build and run. Splitting it pays off when, for example, marks entry gets very heavy at exam time and only that part has to be scaled.
