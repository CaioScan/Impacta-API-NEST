import { ConflictException, NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { UsuariosRepository } from './usuarios.repository';
import { UsuariosService } from './usuarios.service';

describe('UsuariosService', () => {
  let service: UsuariosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UsuariosService, UsuariosRepository],
    }).compile();

    service = module.get(UsuariosService);
  });

  it('cria e lista usuários normalizando os dados', () => {
    const criado = service.criar({
      nome: '  Maria Silva  ',
      email: 'MARIA@EXEMPLO.COM',
    });

    expect(criado).toEqual({
      id: 1,
      nome: 'Maria Silva',
      email: 'maria@exemplo.com',
    });
    expect(service.listar()).toEqual([criado]);
  });

  it('impede o cadastro do mesmo e-mail', () => {
    service.criar({ nome: 'Maria', email: 'maria@exemplo.com' });

    expect(() =>
      service.criar({ nome: 'Outra Maria', email: 'MARIA@EXEMPLO.COM' }),
    ).toThrow(ConflictException);
  });

  it('busca e exclui um usuário pelo id', () => {
    const criado = service.criar({ nome: 'João', email: 'joao@exemplo.com' });

    expect(service.buscarPorId(criado.id)).toEqual(criado);
    service.excluir(criado.id);
    expect(() => service.buscarPorId(criado.id)).toThrow(NotFoundException);
  });
});
