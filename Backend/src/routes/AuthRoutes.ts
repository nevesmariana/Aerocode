import type {
    FastifyInstance
  } from "fastify";
  
  import {
    AuthController
  } from "../controllers/AuthController";
  
  const controller =
    new AuthController();
  
  export async function authRoutes(
    app: FastifyInstance
  ) {
  
    app.post(
      "/login",
      controller.login
    );
  }