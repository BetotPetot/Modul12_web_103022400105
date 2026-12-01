import { Test } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { PrismaService } from '../prisma/prisma.service';
import { jest, describe, beforeEach, it, expect} from '@jest/globals'
import { title } from 'process';

describe('TasksService', () => {
  let service: TasksService;

  const prismaMock = {
    task: { findUnique: jest.fn<any>(), delete: jest.fn<any>() }
  };

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [TasksService, { provide: PrismaService, useValue: prismaMock }]
    }).compile();

    service = module.get(TasksService);
    jest.clearAllMocks();
  });

  it('findOne melempar NotFoundException jika task tidak ditemukan', async () => {
    prismaMock.task.findUnique.mockResolvedValue(null);
    await expect(service.findOne('x')).rejects.toThrow(NotFoundException); 
  });

  it('mengembalikan task jika ditemukan', async () => {
    const task = { id: '1', title: 'Belajar', done: false };
    prismaMock.task.findUnique.mockResolvedValue(task);
    await expect(service.findOne('1')).resolves.toEqual(task);
  });

  it('remove memanggil delete untuk id yang ada', async () => {
    // TODO: Arrange
    const task = { id: 'task-id', title: 'Review', done: false};
    prismaMock.task.findUnique.mockResolvedValue(task);
    prismaMock.task.delete.mockResolvedValue(task);
    // TODO: Act
    const result = await service.remove('task-id')
    // TODO: Assert
    expect(prismaMock.task.delete).toHaveBeenCalledWith({where:{id: 'task-id'}});
    expect(result).toEqual(task);
  });
});
