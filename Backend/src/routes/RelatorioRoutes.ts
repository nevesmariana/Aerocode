import type {
  FastifyInstance
} from "fastify";

import {
  RelatorioController
} from "../controllers/RelatorioController";

const controller =
  new RelatorioController();

export async function relatorioRoutes(
  app: FastifyInstance
) {

  app.get(
    "/relatorios/:aeronaveId",
    controller.gerar
  );

}