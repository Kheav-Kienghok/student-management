import { Args, Mutation, Resolver, Query } from '@nestjs/graphql';
import { LessonType } from 'src/lesson/lesson.type';
import { StudentService } from './student.service';
import { StudentType } from './student.type';
import { CreateStudentInput } from './create-student.input';

@Resolver((_of) => LessonType)
export class StudentResolver {
  constructor(private studentService: StudentService) {}

  @Query((returns) => StudentType)
  async student(@Args('id') id: string) {
    return this.studentService.getStudentById(id);
  }

  @Query((returns) => [StudentType])
  async students() {
    return this.studentService.getAllStudents();
  }

  @Mutation((returns) => StudentType)
  async createStudent(
    @Args('createStudentInput') createStudentInput: CreateStudentInput,
  ) {
    return this.studentService.createStudent(createStudentInput);
  }
}
