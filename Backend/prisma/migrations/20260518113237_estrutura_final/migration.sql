/*
  Warnings:

  - The values [EXECUTIVA] on the enum `Aeronave_tipo` will be removed. If these variants are still used in the database, this will fail.
  - The values [ADMIN] on the enum `Funcionario_nivelPermissao` will be removed. If these variants are still used in the database, this will fail.
  - The values [MOTOR,ASA,TREM_POUSO,FUSELAGEM,ELETRONICA] on the enum `Peca_tipo` will be removed. If these variants are still used in the database, this will fail.
  - The values [DISPONIVEL,EM_USO,DANIFICADA] on the enum `Peca_status` will be removed. If these variants are still used in the database, this will fail.
  - The values [PRESSAO,ESTRUTURAL,SEGURANCA] on the enum `Teste_tipo` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterTable
ALTER TABLE `aeronave` MODIFY `tipo` ENUM('COMERCIAL', 'MILITAR') NOT NULL;

-- AlterTable
ALTER TABLE `funcionario` MODIFY `nivelPermissao` ENUM('ADMINISTRADOR', 'ENGENHEIRO', 'OPERADOR') NOT NULL;

-- AlterTable
ALTER TABLE `peca` MODIFY `tipo` ENUM('NACIONAL', 'IMPORTADA') NOT NULL,
    MODIFY `status` ENUM('EM_PRODUCAO', 'EM_TRANSPORTE', 'PRONTA') NOT NULL;

-- AlterTable
ALTER TABLE `teste` MODIFY `tipo` ENUM('ELETRICO', 'HIDRAULICO', 'AERODINAMICO') NOT NULL;
