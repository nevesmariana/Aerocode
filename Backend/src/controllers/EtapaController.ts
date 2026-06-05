import type {
  FastifyReply,
  FastifyRequest
} from "fastify";

import type {
  EtapaCreateData
} from "../entities/EtapaRepository";

import {
  EtapaService
} from "../services/EtapaService";

const service =
  new EtapaService();

export class EtapaController {

  async create(
    request: FastifyRequest<{
      Body: EtapaCreateData
    }>,
    reply: FastifyReply
  ) {

    const etapa =
      await service.create(
        request.body
      );

    return reply
      .status(201)
      .send(etapa);
  }

  async findAll(
    request: FastifyRequest,
    reply: FastifyReply
  ) {

    const etapas =
      await service.findAll();

    return reply.send(etapas);
  }

  async findById(
    request: FastifyRequest<{
      Params: { id: string }
    }>,
    reply: FastifyReply
  ) {

    const etapa =
      await service.findById(
        Number(request.params.id)
      );

    return reply.send(etapa);
  }

  async update(
    request: FastifyRequest<{
      Params: { id: string };
      Body: EtapaCreateData;
    }>,
    reply: FastifyReply
  ) {

    const etapa =
      await service.update(
        Number(request.params.id),
        request.body
      );

    return reply.send(etapa);
  }

  async patch(
    request: FastifyRequest<{
      Params: { id: string };
      Body: Partial<EtapaCreateData>;
    }>,
    reply: FastifyReply
  ) {

    const etapa =
      await service.patch(
        Number(request.params.id),
        request.body
      );

    return reply.send(etapa);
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