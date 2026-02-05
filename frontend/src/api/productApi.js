import axios from 'axios'

export const getProducts = (params)=>{
    return axios.get("http://localhost:5000/api/products",{ params });
}