# Wildberries API Data Fetcher & Integrator (Next.js / TypeScript)

Интеграционный Fullstack-сервис для автоматизации сбора данных из маркетплейса Wildberries, их агрегации в реляционной базе данных и последующего экспорта отчетности.

## Ключевой функционал и архитектура:
* **API Integration:** Написан клиент для сбора данных с API Wildberries с обработкой ответов маркетплейса.
* **Database & ORM:** Проектирование схемы данных и хранение собранной информации в СУБД **PostgreSQL**.
* **Google Sheets Export:** Реализован модуль автоматической выгрузки и обновления (Upsert) полученных финансовых/товарных метрик в Google Sheets через официальный Google Sheets API для удобного анализа и отчетности.
* **Type Safety:** Покрытие кода строгой типизацией на TypeScript.

## Стек технологий:
TypeScript, Next.js, Node.js, PostgreSQL, Google Sheets API, REST API.
