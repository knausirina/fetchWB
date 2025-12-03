import env from "#config/env/env.js";
import { BoxData } from "#savedata/WbService.js";
import { getErrorMessage } from "#utils/errors.js";
import { google } from "googleapis";
import { setTimeout } from "timers/promises";

class GoogleSheetsService {
    private auth;
    private sheets;
    private config;

    constructor() {
        this.auth = new google.auth.GoogleAuth({
            credentials: {
                client_email: env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
                private_key: env.GOOGLE_PRIVATE_KEY,
            },
            //scopes: ["https://www.googleapis.com/auth/spreadsheets"],
        });
        this.sheets = google.sheets({ version: "v4", auth: this.auth });
        this.config = JSON.parse(env.GOOGLE_SHEET_CONFIG);
    }

    async saveData(boxDatas: BoxData[]): Promise<void> {
        const spreadsheetId = env.GOOGLE_SHEET_ID;

        if (!spreadsheetId) {
            throw new Error("Google Sheets ID not configured");
        }

        boxDatas.sort((a, b) => a.boxDeliveryCoefExpr.localeCompare(b.boxDeliveryCoefExpr));

        var rangeTemplate = this.config[0].range;
        var rangeAllRows = rangeTemplate.replaceAll("{row}", 999);

        await this.sheets.spreadsheets.values.clear({
            spreadsheetId: spreadsheetId,
            range: rangeAllRows,
        });

        var i = 0;
        for (var item of boxDatas) {
            i++;
            var range = rangeTemplate.replaceAll("{row}", i);
                console.log("try save item ", item.geoName);
                try {
                    await this.sheets.spreadsheets.values.update({
                        spreadsheetId: spreadsheetId,
                        range: range,
                        valueInputOption: "RAW",
                        requestBody: {
                            values: [
                                [
                                    item.date,
                                    item.hash,
                                    item.boxDeliveryBase,
                                    item.boxDeliveryCoefExpr,
                                    item.boxDeliveryLiter,
                                    item.boxDeliveryMarketplaceBase,
                                    item.boxDeliveryMarketplaceCoefExpr,
                                    item.boxDeliveryMarketplaceLiter,
                                    item.boxStorageBase,
                                    item.boxStorageCoefExpr,
                                    item.boxStorageLiter,
                                    item.geoName,
                                    item.warehouseName,
                                    item.geoName,
                                ],
                            ],
                        },
                    });
                    break;
                } catch (error) {
                    console.error("Error write in Google Sheets:", error);
                    const errorString = getErrorMessage(error);
                    if (errorString.includes("Quota exceeded"))
                    {
                        await setTimeout(1000);
                    }
                }
        }
    }
}

export const googleSheetsService = new GoogleSheetsService();
