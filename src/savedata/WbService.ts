import { API_URL } from "#config/config.js";
import crypto from "crypto";

export interface BoxData {
    boxDeliveryBase: string;
    boxDeliveryCoefExpr: string;
    boxDeliveryLiter: string;
    boxDeliveryMarketplaceBase: string;
    boxDeliveryMarketplaceCoefExpr: string;
    boxDeliveryMarketplaceLiter: string;
    boxStorageBase: string;
    boxStorageCoefExpr: string;
    boxStorageLiter: string;
    geoName: string;
    warehouseName: string;
    hash: string;
    date: string;
}

const API_KEY = process.env.API_KEY;

export class WbService {
    async getBoxData(): Promise<BoxData[] | null> {
        console.log("start fetch data from wb");
        const formattedDate = this.getFormatedDate();
        const url = API_URL.replace("formattedDate", formattedDate);

        const response = await fetch(url, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                Authorization: API_KEY!,
            },
        });

        const json = await response.json();
        if (!json.response || !json.response.data) return null;
        var data = json.response.data.warehouseList;

        var date = new Date();
        date.setHours(0);
        date.setMinutes(0);
        date.setMinutes(0);
        date.setSeconds(0);
        date.setMilliseconds(0);

        const array: BoxData[] = data as BoxData[];

        for (var i = 0; i < array.length; i++) {
            array[i].hash = this.getSha256Hash(array[i].geoName + array[i].warehouseName + date);
            array[i].date = date.toISOString();
        }
        
        return array;
    }

    getFormatedDate(): string {
        const today = new Date();
        const year = today.getFullYear();
        const month = (today.getMonth() + 1).toString().padStart(2, "0");
        const day = today.getDate().toString().padStart(2, "0");

        const formattedDate = `${year}-${month}-${day}`;
        return formattedDate;
    }

    getSha256Hash(value: string) {
        return crypto.createHash("sha256").update(value).digest("hex");
    }
}

export const wbService = new WbService();