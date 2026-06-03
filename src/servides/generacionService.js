import api from './api'


const endPoint= 'generaciones'

export const listar = async () => {
    const response = await api.get(endPoint);
    return response.data;
}
