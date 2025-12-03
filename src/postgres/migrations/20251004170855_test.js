import { tariffBoxesTable } from "#config/config.js";

/**
 * @param {import("knex").Knex} knex
 * @returns {Promise<void>}
 */
export async function up(knex) {
    return knex.schema.createTable(tariffBoxesTable, (table) => {
        table.increments("id").primary();
        table.string("boxDeliveryBase");
        table.string("boxDeliveryCoefExpr");
        table.string("boxDeliveryLiter");
        table.string("boxDeliveryMarketplaceBase");
        table.string("boxDeliveryMarketplaceCoefExpr");
        table.string("boxDeliveryMarketplaceLiter");
        table.string("boxStorageBase");
        table.string("boxStorageCoefExpr");
        table.string("boxStorageLiter");
        table.string("geoName");
        table.string("warehouseName");
        table.string("hash").unique();
        table.date("date").notNullable();
    });
}
/**
 * @param {import("knex").Knex} knex
 * @returns {Promise<void>}
 */
export async function down(knex) {
    return knex.schema.dropTable(tariffBoxesTable);
}
