import axiosConfig from "../axiosConfig";

export const product=async()=>
{
    try {
        const response= await axiosConfig.get('/products');
        // console.log("serviceData",response.data)
        return response.data 
        
    } catch (error) {
     console.log(error)   
    }
}