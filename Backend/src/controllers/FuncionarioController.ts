import type { FastifyReply, FastifyRequest } from "fastify";
import { FuncionarioService } from "../services/FuncionarioService";

const service = new FuncionarioService();

export class FuncionarioController {

  async create(
    request: FastifyRequest,
    reply: FastifyReply
  ) {
    const funcionario = await service.create(
      request.body
    );

    return reply.status(201).send(funcionario);
  }
  
  async findAll(
    request: FastifyRequest,
    reply: FastifyReply
  ) {
    const funcionarios = await service.findAll();

    return reply.send(funcionarios);
  }

  async findById(
    request: FastifyRequest<{ Params: { id: string } }>,
    reply: FastifyReply
  ) {
    const funcionario = await service.findById(
      Number(request.params.id)
    );

    return reply.send(funcionario);
  }

  async update(
    request: FastifyRequest<{
      Params: { id: string };
      Body: any;
    }>,
    reply: FastifyReply
  ) {
  
    const funcionario = await service.update(
      Number(request.params.id),
      request.body
    );
  
    return reply.send(funcionario);
  }
  
  async patch(
    request: FastifyRequest<{
      Params: { id: string };
      Body: any;
    }>,
    reply: FastifyReply
  ) {

    const funcionario =
      await service.patch(
        Number(request.params.id),
        request.body
      );

    return reply.send(funcionario);
  }

  async delete(
    request: FastifyRequest<{
      Params: { id: string };
    }>,
    reply: FastifyReply
  ) {
  
    await service.delete(
      Number(request.params.id)
    );
  
    return reply.status(204).send();
  }
}