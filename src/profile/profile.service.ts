import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ProfileService {
  constructor(private readonly prisma: PrismaService) {}

  async getProfile() {
    const profile = await this.prisma.profile.findFirst({
      include: { skills: true, experience: true },
      orderBy: { id: 'asc' },
    });

    if (!profile) {
      throw new NotFoundException('Профиль ещё не засеян — запусти prisma:seed');
    }

    return profile;
  }

  async getSkillsByCategory(category: string) {
    return this.prisma.skill.findMany({ where: { category } });
  }
}
