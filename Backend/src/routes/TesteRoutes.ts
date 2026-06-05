import type {
  FastifyInstance
} from "fastify";

import {
  TesteController
} from "../controllers/TesteController";

const controller =
  new TesteController();

export async function testeRoutes(
  app: FastifyInstance
) {

  app.post(
    "/testes",
    controller.create
  );

  app.get(
    "/testes",
    controller.findAll
  );

  app.get(
    "/testes/:id",
    controller.findById
  );

  app.put(
    "/testes/:id",
    controller.update
  );

  app.patch(
    "/testes/:id",
    controller.patch
  );

  app.delete(
    "/testes/:id",
    controller.delete
  );
}