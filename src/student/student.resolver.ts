import { Args, Mutation, Resolver, Query } from '@nestjs/graphql';
import { StudentService } from './student.service';
import { StudentType } from './student.type';
import { CreateStudentInput } from './create-student.input';

@Resolver((of) => StudentType)
export class StudentResolver {
  constructor(private studentService: StudentService) {}

  @Query((returns) => StudentType)
  async student(@Args('id') id: string) {
    try {
      return await this.studentService.getStudentById(id);
    } catch (error) {
      throw new Error(`Failed to fetch student: ${error.message}`);
    }
  }

  @Query((returns) => [StudentType])
  async students() {
    try {
      return await this.studentService.getAllStudents();
    } catch (error) {
      throw new Error(`Failed to fetch students: ${error.message}`);
    }
  }

  @Mutation((returns) => StudentType)
  async createStudent(
    @Args('createStudentInput') createStudentInput: CreateStudentInput,
  ) {
    try {
      return await this.studentService.createStudent(createStudentInput);
    } catch (error) {
      throw new Error(`Failed to create student: ${error.message}`);
    }
  }
}
