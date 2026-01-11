import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Lesson } from './lesson.entity';
import { v4 as uuid } from 'uuid';
import { MongoRepository } from 'typeorm';
import { CreateLessonInput } from './lesson.input';
import { UpdateLessonInput } from './updateLesson.input';

@Injectable()
export class LessonService {
  constructor(
    @InjectRepository(Lesson)
    private lessonRepository: MongoRepository<Lesson>,
  ) {}

  async getAllLessons(): Promise<Lesson[]> {
    return this.lessonRepository.find();
  }

  async createLesson(createLessonInput: CreateLessonInput): Promise<Lesson> {
    const { name, startDate, endDate, students } = createLessonInput;

    const lesson = this.lessonRepository.create({
      id: uuid(),
      name,
      startDate,
      endDate,
      students,
    });

    return this.lessonRepository.save(lesson);
  }

  async getLessonById(id: string): Promise<Lesson | null> {
    return this.lessonRepository.findOneBy({ id });
  }

  async assignStudentToLesson(
    lessonId: string,
    studentIds: string[],
  ): Promise<Lesson> {
    const lesson = await this.lessonRepository.findOne({
      where: { id: lessonId },
    });

    if (!lesson) throw new NotFoundException(`Lesson ${lessonId} not found`);

    lesson.students = Array.from(new Set([...lesson.students, ...studentIds]));

    return this.lessonRepository.save(lesson);
  }

  async updateLesson(
    id: string,
    updateLessonInput: UpdateLessonInput,
  ): Promise<Lesson> {
    const lesson = await this.lessonRepository.findOneBy({ id });

    if (!lesson) {
      throw new NotFoundException(`Lesson with ID ${id} not found`);
    }

    Object.assign(lesson, updateLessonInput);

    return this.lessonRepository.save(lesson);
  }

  async deleteLesson(id: string): Promise<void> {
    const result = await this.lessonRepository.deleteOne({ id });
    if (result.deletedCount === 0) {
      throw new NotFoundException(`Lesson with ID ${id} not found`);
    }
  }
}
