/*
  Warnings:

  - You are about to drop the column `dataCriacao` on the `aeronave` table. All the data in the column will be lost.
  - You are about to drop the column `fabricante` on the `aeronave` table. All the data in the column will be lost.
  - You are about to drop the column `nome` on the `aeronave` table. All the data in the column will be lost.
  - You are about to drop the column `status` on the `aeronave` table. All the data in the column will be lost.
  - You are about to drop the column `dataFim` on the `etapa` table. All the data in the column will be lost.
  - You are about to drop the column `dataInicio` on the `etapa` table. All the data in the column will be lost.
  - You are about to drop the column `descricao` on the `etapa` table. All the data in the column will be lost.
  - The values [EM_ANDAMENTO] on the enum `Etapa_status` will be removed. If these variants are still used in the database, this will fail.
  - You are about to drop the column `cargo` on the `funcionario` table. All the data in the column will be lost.
  - You are about to drop the column `email` on the `funcionario` table. All the data in the column will be lost.
  - You are about to drop the column `codigoSerie` on the `peca` table. All the data in the column will be lost.
  - You are about to drop the column `dataCriacao` on the `relatorio` table. All the data in the column will be lost.
  - You are about to drop the column `descricao` on the `relatorio` table. All the data in the column will be lost.
  - You are about to drop the column `titulo` on the `relatorio` table. All the data in the column will be lost.
  - You are about to drop the column `nome` on the `teste` table. All the data in the column will be lost.
  - You are about to drop the column `observacoes` on the `teste` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[codigo]` on the table `Aeronave` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[codigoFuncionario]` on the table `Funcionario` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[usuario]` on the table `Funcionario` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `alcance` to the `Aeronave` table without a default value. This is not possible if the table is not empty.
  - Added the required column `capacidade` to the `Aeronave` table without a default value. This is not possible if the table is not empty.
  - Added the required column `codigo` to the `Aeronave` table without a default value. This is not possible if the table is not empty.
  - Added the required column `prazo` to the `Etapa` table without a default value. This is not possible if the table is not empty.
  - Added the required column `codigoFuncionario` to the `Funcionario` table without a default value. This is not possible if the table is not empty.
  - Added the required column `endereco` to the `Funcionario` table without a default value. This is not possible if the table is not empty.
  - Added the required column `telefone` to the `Funcionario` table without a default value. This is not possible if the table is not empty.
  - Added the required column `usuario` to the `Funcionario` table without a default value. This is not possible if the table is not empty.
  - Added the required column `fornecedor` to the `Peca` table without a default value. This is not possible if the table is not empty.
  - Added the required column `cliente` to the `Relatorio` table without a default value. This is not possible if the table is not empty.
  - Added the required column `dataEntrega` to the `Relatorio` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX `Funcionario_email_key` ON `funcionario`;

-- AlterTable
ALTER TABLE `aeronave` DROP COLUMN `dataCriacao`,
    DROP COLUMN `fabricante`,
    DROP COLUMN `nome`,
    DROP COLUMN `status`,
    ADD COLUMN `alcance` DOUBLE NOT NULL,
    ADD COLUMN `capacidade` INTEGER NOT NULL,
    ADD COLUMN `codigo` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `etapa` DROP COLUMN `dataFim`,
    DROP COLUMN `dataInicio`,
    DROP COLUMN `descricao`,
    ADD COLUMN `prazo` VARCHAR(191) NOT NULL,
    MODIFY `status` ENUM('PENDENTE', 'ANDAMENTO', 'CONCLUIDA') NOT NULL;

-- AlterTable
ALTER TABLE `funcionario` DROP COLUMN `cargo`,
    DROP COLUMN `email`,
    ADD COLUMN `codigoFuncionario` VARCHAR(191) NOT NULL,
    ADD COLUMN `endereco` VARCHAR(191) NOT NULL,
    ADD COLUMN `telefone` VARCHAR(191) NOT NULL,
    ADD COLUMN `usuario` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `peca` DROP COLUMN `codigoSerie`,
    ADD COLUMN `fornecedor` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `relatorio` DROP COLUMN `dataCriacao`,
    DROP COLUMN `descricao`,
    DROP COLUMN `titulo`,
    ADD COLUMN `cliente` VARCHAR(191) NOT NULL,
    ADD COLUMN `conteudo` VARCHAR(191) NULL,
    ADD COLUMN `dataEntrega` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `teste` DROP COLUMN `nome`,
    DROP COLUMN `observacoes`;

-- CreateTable
CREATE TABLE `EtapaFuncionario` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `etapaId` INTEGER NOT NULL,
    `funcionarioId` INTEGER NOT NULL,

    UNIQUE INDEX `EtapaFuncionario_etapaId_funcionarioId_key`(`etapaId`, `funcionarioId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateIndex
CREATE UNIQUE INDEX `Aeronave_codigo_key` ON `Aeronave`(`codigo`);

-- CreateIndex
CREATE UNIQUE INDEX `Funcionario_codigoFuncionario_key` ON `Funcionario`(`codigoFuncionario`);

-- CreateIndex
CREATE UNIQUE INDEX `Funcionario_usuario_key` ON `Funcionario`(`usuario`);

-- AddForeignKey
ALTER TABLE `EtapaFuncionario` ADD CONSTRAINT `EtapaFuncionario_etapaId_fkey` FOREIGN KEY (`etapaId`) REFERENCES `Etapa`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `EtapaFuncionario` ADD CONSTRAINT `EtapaFuncionario_funcionarioId_fkey` FOREIGN KEY (`funcionarioId`) REFERENCES `Funcionario`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
