// Update with your config settings.

/** @type {Object<string, import("knex").Knex.Config>} */
module.exports = {
    development: {
        client: "pg",
        connection: {
            database: "postgres",
            user: "postgres",
            password: "1",
        },
        migrations: {
            stub: "src/config/knex/migration.stub.js",
            directory: "./src/postgres/migrations",
            tableName: "migrations",
            extension: "ts",
        },
        debug: true,
    },

    staging: {
        client: "pg",
        connection: {
            database: "postgres",
            user: "postgres",
            password: "1",
        },
        pool: {
            min: 2,
            max: 10,
        },
        migrations: {
            stub: "src/config/knex/migration.stub.js",
            directory: "./src/postgres/migrations",
            tableName: "migrations",
            extension: "ts",
        },
        debug: true,
    },

    production: {
        client: "pg",
        connection: {
            database: "postgres",
            user: "postgres",
            password: "1",
        },
        pool: {
            min: 2,
            max: 10,
        },
        migrations: {
            stub: "src/config/knex/migration.stub.js",
            directory: "./src/postgres/migrations",
            tableName: "migrations",
            extension: "ts",
        },
        debug: true,
    },
};
