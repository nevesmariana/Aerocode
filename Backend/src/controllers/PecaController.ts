import type {
    FastifyReply,
    FastifyRequest
  } from "fastify";
  
  import type {
    PecaCreateData
  } from "../entities/PecaRepository";
  
  import {
    PecaService
  } from "../services/PecaService";
  
  const service =
    new PecaService();
  
  export class PecaController {
  
    async create(
      request: FastifyRequest<{
        Body: PecaCreateData
      }>,
      reply: FastifyReply
    ) {
  
      const peca =
        await service.create(
          request.body
        );
  
      return reply
        .status(201)
        .send(peca);
    }
  
    async findAll(
      request: FastifyRequest,
      reply: FastifyReply
    ) {
  
      const pecas =
        await service.findAll();
  
      return reply.send(pecas);
    }
  
    async findById(
      request: FastifyRequest<{
        Params: { id: string }
      }>,
      reply: FastifyReply
    ) {
  
      const peca =
        await service.findById(
          Number(request.params.id)
        );
  
      return reply.send(peca);
    }
  
    async update(
      request: FastifyRequest<{
        Params: { id: string };
        Body: PecaCreateData;
      }>,
      reply: FastifyReply
    ) {
  
      const peca =
        await service.update(
          Number(request.params.id),
          request.body
        );
  
      return reply.send(peca);
    }
  
    async patch(
      request: FastifyRequest<{
        Params: { id: string };
        Body: Partial<PecaCreateData>;
      }>,
      reply: FastifyReply
    ) {
  
      const peca =
        await service.patch(
          Number(request.params.id),
          request.body
        );
  
      return reply.send(peca);
    }
  
    async delete(
      request: FastifyRequest<{
        Params: { id: string }
      }>,
      reply: FastifyReply
    ) {
  
      await service.delete(
        Number(request.params.id)
      );
  
      return reply
        .status(204)
        .send();
    }
  }