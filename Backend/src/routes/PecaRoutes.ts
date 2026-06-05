import type {
    FastifyInstance
  } from "fastify";
  
  import {
    PecaController
  } from "../controllers/PecaController";
  
  const controller =
    new PecaController();
  
  export async function pecaRoutes(
    app: FastifyInstance
  ) {
  
    app.post(
      "/pecas",
      controller.create
    );
  
    app.get(
      "/pecas",
      controller.findAll
    );
  
    app.get(
      "/pecas/:id",
      controller.findById
    );
  
    app.put(
      "/pecas/:id",
      controller.update
    );
  
    app.patch(
      "/pecas/:id",
      controller.patch
    );
  
    app.delete(
      "/pecas/:id",
      controller.delete
    );
  }