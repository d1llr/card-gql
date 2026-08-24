import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.experience.deleteMany();
  await prisma.skill.deleteMany();
  await prisma.profile.deleteMany();

  const profile = await prisma.profile.create({
    data: {
      fullName: 'Роман Мадраимов',
      title: 'Node.js Tech Lead / Fullstack-разработчик',
      summary:
        '4+ года коммерческой разработки, 3 года — тимлид команды из 7 инженеров. ' +
        'Строю event-driven архитектуру на Kafka + Debezium (CDC), включая Saga с ' +
        'компенсирующими rollback-транзакциями между сервисами. Довожу сервисы до ' +
        'продакшена через Docker/Kubernetes/ArgoCD.',
      yearsExp: 4.5,
      location: 'Москва',
      telegram: '@rmaalreadywokeup',
      github: 'github.com/d1llr',
      leetcode: 'leetcode.com/u/d1llr',
      email: 'madramov.02@gmail.com',
    },
  });

  await prisma.skill.createMany({
    data: [
      { category: 'Backend', name: 'Node.js', profileId: profile.id },
      { category: 'Backend', name: 'TypeScript', profileId: profile.id },
      { category: 'Backend', name: 'NestJS', profileId: profile.id },
      { category: 'Backend', name: 'Express.js', profileId: profile.id },
      { category: 'Данные', name: 'PostgreSQL', profileId: profile.id },
      { category: 'Данные', name: 'GraphQL', profileId: profile.id },
      { category: 'События', name: 'Kafka', profileId: profile.id },
      { category: 'События', name: 'Debezium (CDC)', profileId: profile.id },
      { category: 'События', name: 'Saga (rollback)', profileId: profile.id },
      { category: 'Кэш', name: 'Redis', profileId: profile.id },
      { category: 'Frontend', name: 'React', profileId: profile.id },
      { category: 'Frontend', name: 'Next.js', profileId: profile.id },
      { category: 'DevOps', name: 'Docker', profileId: profile.id },
      { category: 'DevOps', name: 'Kubernetes', profileId: profile.id },
      { category: 'DevOps', name: 'ArgoCD', profileId: profile.id },
      { category: 'AI-инструменты', name: 'Claude Code (агентская разработка)', profileId: profile.id },
    ],
  });

  await prisma.experience.createMany({
    data: [
      {
        company: 'AG Soft',
        role: 'FullStack-разработчик / Tech Lead / Team Lead',
        period: 'Июль 2023 — настоящее время',
        highlight:
          'Построил event-driven архитектуру на Kafka + Debezium, поднял RPS сервиса ' +
          'с 1 000 до 10 000+ через Redis-кэш и асинхронную обработку. Руковожу командой из 7 человек.',
        profileId: profile.id,
      },
    ],
  });

  console.log('Seed complete:', profile.fullName);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
