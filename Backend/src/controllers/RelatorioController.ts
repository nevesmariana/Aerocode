import type {
  FastifyReply,
  FastifyRequest
} from "fastify";

import {
  RelatorioService
} from "../services/RelatorioService";

const service =
  new RelatorioService();

export class RelatorioController {

  async gerar(
    request: FastifyRequest<{
      Params: { aeronaveId: string }
    }>,
    reply: FastifyReply
  ) {

    const relatorio =
      await service.gerarRelatorio(
        Number(request.params.aeronaveId)
      );

    return reply.send(relatorio);
  }
}