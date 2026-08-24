import { Resolver, Query, Args } from '@nestjs/graphql';
import { Profile } from './entities/profile.entity';
import { Skill } from './entities/skill.entity';
import { ProfileService } from './profile.service';

@Resolver(() => Profile)
export class ProfileResolver {
  constructor(private readonly profileService: ProfileService) {}

  @Query(() => Profile, {
    description: 'Цифровая визитка Романа Мадраимова',
  })
  profile() {
    return this.profileService.getProfile();
  }

  @Query(() => [Skill], {
    description: 'Навыки, отфильтрованные по категории (например, "Backend")',
  })
  skillsByCategory(@Args('category') category: string) {
    return this.profileService.getSkillsByCategory(category);
  }
}
