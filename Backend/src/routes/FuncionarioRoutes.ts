import type { FastifyInstance } from "fastify";
import { FuncionarioController } from "../controllers/FuncionarioController";

const controller = new FuncionarioController();

export async function funcionarioRoutes(
  app: FastifyInstance
) {
  app.post(
    "/funcionarios",
    controller.create
  );

  app.get(
    "/funcionarios",
    controller.findAll
  );

  app.get(
    "/funcionarios/:id",
    controller.findById
  );

  app.put(
    "/funcionarios/:id",
    controller.update
  );

  app.patch(
    "/funcionarios/:id",
    controller.patch
  );

  app.delete(
    "/funcionarios/:id",
    controller.delete
  );
}