# Student Management Project

A GraphQL-based backend for managing students and lessons. Built with NestJS and TypeORM using MongoDB.

## Features

- **Create, Read, Update, Delete (CRUD)** operations for students and lessons
- **Assign students to lessons**
- **Query lessons along with their enrolled students**
- **Flexible date management for lessons**

---

## Installation

1. Clone the repository:

```bash
git clone https://github.com/Kheav-Kienghok/student-management
cd student-management
```

1. Install dependencies:

```bash
npm install
```

1. Configure environment variables in `.env`:

```env
MONGO_URI=<your-mongodb-connection-string>
PORT=3000
```

1. Start the server:

```bash
npm run start:dev
```

Server will run at `http://localhost:3000/graphql` for GraphQL Playground.

---

## GraphQL Mutations

### Create Students

```graphql
mutation {
  charlie: createStudent(
    createStudentInput: { firstName: "Charlie", lastName: "Green" }
  ) { id firstName lastName }

  diana: createStudent(
    createStudentInput: { firstName: "Diana", lastName: "White" }
  ) { id firstName lastName }

  eve: createStudent(
    createStudentInput: { firstName: "Eve", lastName: "Black" }
  ) { id firstName lastName }

  frank: createStudent(
    createStudentInput: { firstName: "Frank", lastName: "Blue" }
  ) { id firstName lastName }
}
```

### Create Lessons

```graphql
mutation {
  science301: createLesson(
    createLessonInput: {
      name: "Science 301"
      startDate: "2026-03-01"
      endDate: "2026-08-01"
      students: [
        "cf5298c0-3c22-40fb-a55d-5d193f550815",
        "e1c2614d-0e0d-4571-8b32-b1711f853146",
        "d3df5ba8-7d99-47ce-a4ff-1d51fff698f6",
        "d02e8106-3bf8-4576-bd21-8f984c3882d3"
      ]
    }
  ) { id name startDate endDate students { firstName lastName } }

  art401: createLesson(
    createLessonInput: {
      name: "Art 401"
      startDate: "2026-04-01"
      endDate: "2026-09-01"
      students: [
        "cf5298c0-3c22-40fb-a55d-5d193f550815",
        "e1c2614d-0e0d-4571-8b32-b1711f853146"
      ]
    }
  ) { id name startDate endDate students { firstName lastName } }
}
```

### Assign Students to Lesson

```graphql
mutation AssignStudentsToLesson {
  assignStudentToLesson(
    assignStudentToLessonInput: {
      lessonId: "1b8d101b-38b5-492c-a845-131309682a02"
      studentIds: [
        "25ca13e0-ea40-49f9-8e6b-def821d633fb",
        "285f6944-b998-462c-b35d-fdd6111d0c41",
        "766590b3-c90b-49a5-a476-da595c4e7638",
        "c1710863-3086-45f6-bf4b-6da740e49b23"
      ]
    }
  ) { id name students { id firstName lastName } }
}
```

### Update Lesson

```graphql
mutation {
  updateLesson(
    id: "314508cb-5845-4dfb-adae-553fc937234c"
    updateLessonInput: {
      name: "Distributed Systems"
      students: [
        "54f3abf4-f5c2-4479-8e65-5528a8aa7e99",
        "3c5c759d-138a-4909-b56d-a1482918d51c",
        "49c864ef-fabc-409a-92d2-be6132a5f368",
        "653a1fe2-33f8-4ce4-926c-403a8159f6ca"
      ]
    }
  ) { id name students { firstName lastName } }
}
```

### Delete Lesson

```graphql
mutation {
  deleteLesson(
    id: "6498c2e8-60f1-47a6-90c0-782bfe2da74e"
  ) { id name }
}
```
