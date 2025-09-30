import express from "express";
import { BuscarRestaurantes, buscarRestaurantePorCidade, buscarRestaurantePorId, buscarRestaurantePorTipoCulinario } from "./Servicos/servicos.js"

const app = express();
const ip = 8080;


app.get('/restaurantes', (req, res) => {
  const cidadeRestaurantes = req.query.cidade;
  const resultado = cidadeRestaurantes ? buscarRestaurantePorCidade(cidadeRestaurantes) : BuscarRestaurantes();
  if (resultado.length > 0) {
    res.json(resultado);
  } else {
    res.status(404).send({"erro" : "Nenhum Restaurante encontrado"});
  }
});

app.get("/restaurantes/:idRestaurante", (req, res) => {
    const restaurante = buscarRestaurantePorId(req.params.idRestaurante);
 
    if (restaurante) {
      res.json(restaurante);
    } else if (isNaN(parseInt(req.params.idRestaurante))) {
      res.status(400).send({ "erro" : "Requisição Inválida" });
    } else {
      res.status(404).send({ "erro" : "Id de restaurante não encontrado"});
    }
  });

app.get("/restaurantes/tipo/:tipo", (req, res) => {
    const restaurante = buscarRestaurantePorTipoCulinario(req.params.tipo);

    if (restaurante) {
      res.json(restaurante);
    } else if (NaN(req.params.tipo)) {
      res.status(400).send({ "erro" : "Requisição Inválida" });
    } else {
      res.status(404).send({ "erro" : "Tipo de restaurante não encontrado"});
    }
  });

app.listen(ip, () => {
    console.log("Sevidor Iniciado em: http://localhost:" + ip + "/restaurantes")
})



