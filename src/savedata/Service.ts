import { googleSheetsService } from "#googlesheets/GoogleSheetsService.js";
import { dbService } from "./DbService.js";
import { wbService } from "./WbService.js";
 
 export const fetchDataAndSave = async () => {
     
    var boxDatas = await wbService.getBoxData();
    if (boxDatas != null)
    {        
        console.log("fetch from wb items.count = ", boxDatas.length);

        console.log("begin save data in db");
        await dbService.saveBoxData(boxDatas);

        console.log("begin save in sheets");
        await googleSheetsService.saveData(boxDatas);
        
        console.log("saved");
    }
}