import { tariffBoxesTable } from "#config/config.js";
import knex from "#postgres/knex.js";
import { BoxData } from "./WbService.js";

export class DbService {
    async saveBoxData(data: BoxData[]) {

        for (var item of data) {
            console.log("try save item", item.geoName);
            try {
                await knex(tariffBoxesTable)
                    .insert({
                        boxDeliveryBase: item.boxDeliveryBase,
                        boxDeliveryCoefExpr: item.boxDeliveryCoefExpr,
                        boxDeliveryLiter: item.boxDeliveryLiter,
                        boxDeliveryMarketplaceBase: item.boxDeliveryMarketplaceBase,
                        boxDeliveryMarketplaceCoefExpr: item.boxDeliveryMarketplaceCoefExpr,
                        boxDeliveryMarketplaceLiter: item.boxDeliveryMarketplaceLiter,
                        boxStorageBase: item.boxStorageBase,
                        boxStorageCoefExpr: item.boxStorageCoefExpr,
                        boxStorageLiter: item.boxStorageLiter,
                        geoName: item.geoName,
                        warehouseName: item.warehouseName,
                        hash: item.hash,
                        date: item.date,
                    })
                    .onConflict(["hash"])
                    .merge({
                        boxDeliveryBase: item.boxDeliveryBase,
                        boxDeliveryCoefExpr: item.boxDeliveryCoefExpr,
                        boxDeliveryLiter: item.boxDeliveryLiter,
                        boxStorageBase: item.boxStorageBase,
                        boxStorageCoefExpr: item.boxStorageCoefExpr,
                        boxStorageLiter: item.boxStorageLiter,
                        boxDeliveryMarketplaceBase: item.boxDeliveryMarketplaceBase,
                        boxDeliveryMarketplaceCoefExpr: item.boxDeliveryMarketplaceCoefExpr,
                        boxDeliveryMarketplaceLiter: item.boxDeliveryMarketplaceLiter,
                    });
            } catch (error) {
                console.log("error insert data:", error);
            }
        }
    }
}

export const dbService = new DbService();
