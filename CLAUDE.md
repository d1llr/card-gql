# Заметка о разработке через Claude Code

Этот проект — цифровая визитка Романа Мадраимова, GraphQL API на NestJS/Prisma —
спроектирован и написан в паре с Claude (агентский режим): постановка задачи →
генерация структуры модулей, схемы Prisma и резолверов → ревью и правки перед
коммитом.

## Структура, сгенерированная и проверенная в этом сеансе
- `prisma/schema.prisma` — модели Profile / Skill / Experience
- `prisma/seed.ts` — сидинг реальных данных профиля
- `src/profile/*` — NestJS-модуль: entity → service → resolver (GraphQL code-first)
- `src/prisma/*` — глобальный Prisma-модуль для DI
- `Dockerfile` + `docker-compose.yml` — контейнеризация и продакшн-запуск
