import commonAPI from "./commonAPI";
import SERVER_URL from "./server_url";

// add customer


export const addCustomerAPI=async(reqBody)=>{
    
    return await commonAPI("POST",`${SERVER_URL}/customer`,reqBody)
}

export const getCustomerAPI=async(reqBody)=>{
    
    return await commonAPI("GET",`${SERVER_URL}/customer`,reqBody)
}