import ColecaoRestaurantes from "../Dados/dados.js";

export const BuscarRestaurantes = () => {
    return ColecaoRestaurantes;
}

export const buscarRestaurantePorCidade = (cidadeRestaurante) => {
    return ColecaoRestaurantes.filter(restaurante => restaurante.cidade.toLowerCase().includes(cidadeRestaurante.toLowerCase()));
};

export const buscarRestaurantePorId = (id) => {
    const idRestaurante = parseInt(id);
    return ColecaoRestaurantes.find(restaurante => restaurante.id === idRestaurante);
};

export const buscarRestaurantePorTipoCulinario = (tipo) => {
    return ColecaoRestaurantes.filter(restaurante => restaurante.tipoCulinaria.toLowerCase().includes(tipo.toLowerCase()));
};



