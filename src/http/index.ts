import axios from "axios";

const http = axios.create({
    baseURL: 'https://discos.profrenansenai.com.br'
})
 
export default http