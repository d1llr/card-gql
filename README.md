# Роман Мадраимов — цифровая визитка (GraphQL API)

Небольшой сервис на NestJS + GraphQL + Prisma, который презентует стек и опыт
Романа Мадраимова, Node.js Tech Lead / Fullstack-разработчика, через
GraphQL-запросы вместо классического PDF-резюме.

## Стек проекта (по заданию)
- **Git** — история коммитов проекта
- **TypeScript** — весь код, строгая типизация
- **Node.js / NestJS** — backend-фреймворк
- **Prisma** — ORM, схема `Profile / Skill / Experience`
- **GraphQL** (code-first, Apollo Driver) — единственный API-слой
- **Docker** — multi-stage сборка + docker-compose для запуска одной командой
- **Claude Code** — проект спроектирован и написан в паре с AI-агентом,
  подробности в [CLAUDE.md](./CLAUDE.md)

## Быстрый запуск через Docker

```bash
docker compose up --build
```

GraphQL playground будет доступен на `http://localhost:3000/graphql`.

## Запуск локально без Docker

```bash
npm install
npx prisma migrate dev --name init
npx prisma db seed
npm run start:dev
```

## Пример запроса

```graphql
query {
  profile {
    fullName
    title
    summary
    telegram
    github
    leetcode
    skills {
      category
      name
    }
    experience {
      company
      role
      highlight
    }
  }
}
```

## Контакты

- Telegram: [@rmaalreadywokeup](https://t.me/rmaalreadywokeup)
- GitHub: [github.com/d1llr](https://github.com/d1llr)
- LeetCode: [leetcode.com/u/d1llr](https://leetcode.com/u/d1llr/)
