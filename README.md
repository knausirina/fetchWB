# Wildberries API Data Fetcher & Integrator (Next.js / TypeScript)

Интеграционный Fullstack-сервис для автоматизации сбора данных из маркетплейса Wildberries, их агрегации в реляционной базе данных и двусторонней синхронизации.

## Ключевой функционал и архитектура:
* **API Integration:** Написан отказоустойчивый клиент для кастомного сбора данных с API Wildberries с обработкой лимитов (Rate Limiting).
* **Database & ORM:** Проектирование схемы данных и хранение информации в СУБД **PostgreSQL** (миграции, индексация связей).
* **Google Sheets Sync:** Реализован модуль автоматической выгрузки и обновления (Upsert) финансовых/товарных метрик в Google Sheets через официальный Google Drive/Sheets API.
* **Type Safety:** 100% покрытие кода строгой типизацией на TypeScript.

## Стек технологий:
TypeScript, Next.js, Node.js, PostgreSQL, Google APIs, REST API.
