import  axios  from "axios";

const url= 'https://localhost:7074/api/'

const api = new axios.create({
    baseURL: url,
    headers:{
        'Content-Type': 'aplication/json',
    }
});


export default api;