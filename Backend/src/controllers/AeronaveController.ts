import type {
    FastifyReply,
    FastifyRequest
  } from "fastify";
  import { AeronaveService } from "../services/AeronaveService";
  import type { AeronaveCreateData } from "../entities/AeronaveRepository";
  
  const service =
    new AeronaveService();
  
  export class AeronaveController {
  
    async create(
      request: FastifyRequest,
      reply: FastifyReply
    ) {
  
      const aeronave =
        await service.create(
          request.body as any
        );
  
      return reply
        .status(201)
        .send(aeronave);
    }
  
    async findAll(
      request: FastifyRequest,
      reply: FastifyReply
    ) {
  
      const aeronaves =
        await service.findAll();
  
      return reply.send(aeronaves);
    }
  
    async findById(
      request: FastifyRequest<{
        Params: { id: string }
      }>,
      reply: FastifyReply
    ) {
  
      const aeronave =
        await service.findById(
          Number(request.params.id)
        );
  
      return reply.send(aeronave);
    }
  
    async update(
      request: FastifyRequest<{
        Params: { id: string };
        Body: Partial<AeronaveCreateData>;
      }>,
      reply: FastifyReply
    ) {
  
      const aeronave = await service.update(
          Number(request.params.id),
          request.body
        );
  
      return reply.send(aeronave);
    }
  
    async patch(
      request: FastifyRequest<{
        Params: { id: string };
        Body: Partial<AeronaveCreateData>;
      }>,
      reply: FastifyReply
    ) {
  
      const aeronave =
        await service.patch(
          Number(request.params.id),
          request.body
        );
  
      return reply.send(aeronave);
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