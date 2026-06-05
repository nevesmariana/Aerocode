import type {
    FastifyInstance
  } from "fastify";
  
  import { AeronaveController }
  from "../controllers/AeronaveController";
  
  const controller =
    new AeronaveController();
  
  export async function aeronaveRoutes(
    app: FastifyInstance
  ) {
  
    app.post(
      "/aeronaves",
      controller.create
    );
  
    app.get(
      "/aeronaves",
      controller.findAll
    );
  
    app.get(
      "/aeronaves/:id",
      controller.findById
    );
  
    app.put(
      "/aeronaves/:id",
      controller.update
    );
  
    app.patch(
      "/aeronaves/:id",
      controller.patch
    );
  
    app.delete(
      "/aeronaves/:id",
      controller.delete
    );
  }