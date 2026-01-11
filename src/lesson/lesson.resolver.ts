import {
  Resolver,
  Query,
  Mutation,
  Args,
  ResolveField,
  Parent,
} from '@nestjs/graphql';
import { LessonService } from './lesson.service';
import { LessonType } from './lesson.type';
import { CreateLessonInput } from './lesson.input';
import { AssignStudentsToLessonInput } from './assign-students-to-lesson.input';
import { StudentService } from 'src/student/student.service';
import { StudentType } from 'src/student/student.type';
import { Lesson } from './lesson.entity';
import { UpdateLessonInput } from './updateLesson.input';

@Resolver((of) => LessonType)
export class LessonResolver {
  constructor(
    private lessonService: LessonService,
    private studentService: StudentService,
  ) {}

  @Query((returns) => LessonType)
  async lesson(@Args('id') id: string) {
    if (!id) {
      throw new Error(
        'Missing required argument: id. Please provide a valid lesson ID to continue.',
      );
    }
    try {
      return await this.lessonService.getLessonById(id);
    } catch (error) {
      throw new Error(`Failed to fetch lesson: ${error.message}`);
    }
  }

  @Query((returns) => [LessonType])
  async lessons() {
    try {
      return await this.lessonService.getAllLessons();
    } catch (error) {
      throw new Error(`Failed to fetch lessons: ${error.message}`);
    }
  }

  @Mutation((returns) => LessonType)
  async createLesson(
    @Args('createLessonInput') createLessonInput: CreateLessonInput,
  ) {
    try {
      return await this.lessonService.createLesson(createLessonInput);
    } catch (error) {
      throw new Error(`Failed to create lesson: ${error.message}`);
    }
  }

  @Mutation((returns) => LessonType)
  async assignStudentToLesson(
    @Args('assignStudentToLessonInput')
    assignStudentToLessonInput: AssignStudentsToLessonInput,
  ) {
    try {
      const { lessonId, studentIds } = assignStudentToLessonInput;
      return await this.lessonService.assignStudentToLesson(
        lessonId,
        studentIds,
      );
    } catch (error) {
      throw new Error(`Failed to assign students to lesson: ${error.message}`);
    }
  }

  @Mutation(() => LessonType)
  updateLesson(
    @Args('id') id: string,
    @Args('updateLessonInput') updateLessonInput: UpdateLessonInput,
  ) {
    return this.lessonService.updateLesson(id, updateLessonInput);
  }

  @Mutation(() => LessonType)
  async deleteLesson(@Args('id') id: string) {
    try {
      const lesson = await this.lessonService.getLessonById(id);
      await this.lessonService.deleteLesson(id);
      return lesson;
    } catch (error) {
      throw new Error(`Failed to delete lesson: ${error.message}`);
    }
  }

  @ResolveField(() => [StudentType])
  async students(@Parent() lesson: Lesson) {
    try {
      return await this.studentService.getManyStudents(lesson.students);
    } catch (error) {
      throw new Error(`Failed to fetch students for lesson: ${error.message}`);
    }
  }
}
