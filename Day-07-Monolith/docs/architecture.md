# Monolithic architecture

All modules run in one Spring Boot process, are built into one jar and share one database.

```mermaid
flowchart TB
    client[Client / Postman] --> app
    subgraph app[student-monolith.jar : port 8080]
        direction TB
        subgraph web[Controllers]
            SC[Student] ~~~ CC[Course] ~~~ MC[Marks] ~~~ DC[Department]
        end
        subgraph svc[Services]
            SS[Student] ~~~ CS[Course] ~~~ MS[Marks] ~~~ DS[Department]
        end
        subgraph repo[Repositories]
            SR[Student] ~~~ CR[Course] ~~~ MR[Marks] ~~~ DR[Department]
        end
        web --> svc --> repo
    end
    repo --> db[(MySQL : monolithdb)]
```
