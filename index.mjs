/****************************************************************************************
 * Description: 
 *  Program to facilitate the transfer of purchase order data from Corona Millworks 
 *  Sage accounting software to their ERP software (Innergy) utilizing the API developed
 *  for the purpose by ROI Consulting.  
 * 
 * Author: Jake Hyer
 ****************************************************************************************/
// Imports
import getAuthToken from "./networkRequests/sage/getAuthToken.mjs"

let bearer_token = "";

async function reauthorize() {
    try{
        bearer_token = await getAuthToken();
        console.log("AccessTokenAquired");
    } catch(error) {
        console.error(error);
    }
}
reauthorize();

setInterval(reauthorize, 10000)

async function checkForPurchaseOrders() {
    // Get new purchase orders every 5 seconds, if any are returned process them and send them to Innergy
    
        try {
            console.log("Check for Purchase Orders")
        } catch (error) {
            console.error(error);
        } finally {
            setTimeout(checkForPurchaseOrders, 5000);
        }
    
}

checkForPurchaseOrders();