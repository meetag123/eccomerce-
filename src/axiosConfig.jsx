import axios from "axios";

const axiosConfig = axios.create({
    baseURL:'https://fakestoreapi.com',
    Headers:{
        "Content-Type":"application/json"
    }
});
export default axiosConfig;