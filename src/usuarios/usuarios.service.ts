import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CriarUsuarioDto } from './dto/criar-usuario.dto';
import { Usuario } from './entities/usuario.entity';
import { UsuariosRepository } from './usuarios.repository';

@Injectable()
export class UsuariosService {
  constructor(private readonly repository: UsuariosRepository) {}

  criar(dados: CriarUsuarioDto): Usuario {
    const nome = dados.nome.trim();
    const email = dados.email.trim().toLowerCase();

    if (this.repository.buscarPorEmail(email)) {
      throw new ConflictException('Já existe um usuário com este e-mail.');
    }

    return this.repository.criar(nome, email);
  }

  listar(): Usuario[] {
    return this.repository.listar();
  }

  buscarPorId(id: number): Usuario {
    const usuario = this.repository.buscarPorId(id);

    if (!usuario) {
      throw new NotFoundException('Usuário não encontrado.');
    }

    return usuario;
  }

  excluir(id: number): void {
    if (!this.repository.excluir(id)) {
      throw new NotFoundException('Usuário não encontrado.');
    }
  }
}
