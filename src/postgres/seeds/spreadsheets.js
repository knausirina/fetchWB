import { tariffBoxesTable } from "#config/config.js";

/**
 * @param {import("knex").Knex} knex
 * @returns {Promise<void>}
 */
export async function seed(knex) {
    await knex(tariffBoxesTable)
        .insert([{ id: 1, date: new Date() }])
        .onConflict(["id"])
        .ignore();
}
