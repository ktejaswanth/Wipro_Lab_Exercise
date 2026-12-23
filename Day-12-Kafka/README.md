# Day 12 – Event-Driven Microservices with Apache Kafka

```
Student registration -> producer (student-service) -> topic student-events -> consumer (marks-service)
```

## Exercises 1 and 2 – Broker and topic

With Docker:

```
docker compose up -d
docker compose exec kafka /opt/kafka/bin/kafka-topics.sh --bootstrap-server localhost:9092 --create --topic student-events
```

Without Docker, use the Apache Kafka 3.8 download on Windows:

```powershell
$id = .\bin\windows\kafka-storage.bat random-uuid
.\bin\windows\kafka-storage.bat format -t $id -c config\kraft\server.properties
.\bin\windows\kafka-server-start.bat config\kraft\server.properties
```

`student-service` also declares the topic (`KafkaTopicConfig`), so it is created at start-up if missing.

## Exercises 3 and 4 – Producer
`StudentEventProducer` sends a `StudentRegisteredEvent` when `POST /api/students` succeeds.

## Exercises 5 and 6 – Consumer
`StudentEventConsumer` in marks-service logs the event and stores it.

## Exercise 7 – Integration
`GET /api/marks/registrations` shows the students marks-service has heard about.

The recorded run is in `screenshots/kafka-workflow.txt`. (It was run with a local Kafka 3.8.1 broker.)
