import type {
  FastifyReply,
  FastifyRequest
} from "fastify";

import type {
  TesteCreateData
} from "../entities/TesteRepository";

import {
  TesteService
} from "../services/TesteService";

const service =
  new TesteService();

export class TesteController {

  async create(
    request: FastifyRequest<{
      Body: TesteCreateData
    }>,
    reply: FastifyReply
  ) {

    const teste =
      await service.create(
        request.body
      );

    return reply
      .status(201)
      .send(teste);
  }

  async findAll(
    request: FastifyRequest,
    reply: FastifyReply
  ) {

    const testes =
      await service.findAll();

    return reply.send(testes);
  }

  async findById(
    request: FastifyRequest<{
      Params: { id: string }
    }>,
    reply: FastifyReply
  ) {

    const teste =
      await service.findById(
        Number(request.params.id)
      );

    return reply.send(teste);
  }

  async update(
    request: FastifyRequest<{
      Params: { id: string };
      Body: TesteCreateData;
    }>,
    reply: FastifyReply
  ) {

    const teste =
      await service.update(
        Number(request.params.id),
        request.body
      );

    return reply.send(teste);
  }

  async patch(
    request: FastifyRequest<{
      Params: { id: string };
      Body: Partial<TesteCreateData>;
    }>,
    reply: FastifyReply
  ) {

    const teste =
      await service.patch(
        Number(request.params.id),
        request.body
      );

    return reply.send(teste);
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