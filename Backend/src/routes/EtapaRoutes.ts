import type {
  FastifyInstance
} from "fastify";

import {
  EtapaController
} from "../controllers/EtapaController";

const controller =
  new EtapaController();

export async function etapaRoutes(
  app: FastifyInstance
) {

  app.post(
    "/etapas",
    controller.create
  );

  app.get(
    "/etapas",
    controller.findAll
  );

  app.get(
    "/etapas/:id",
    controller.findById
  );

  app.put(
    "/etapas/:id",
    controller.update
  );

  app.patch(
    "/etapas/:id",
    controller.patch
  );

  app.delete(
    "/etapas/:id",
    controller.delete
  );
}