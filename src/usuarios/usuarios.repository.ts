import { Injectable } from '@nestjs/common';
import { Usuario } from './entities/usuario.entity';

@Injectable()
export class UsuariosRepository {
  private readonly usuarios: Usuario[] = [];
  private proximoId = 1;

  criar(nome: string, email: string): Usuario {
    const usuario: Usuario = {
      id: this.proximoId++,
      nome,
      email,
    };

    this.usuarios.push(usuario);
    return { ...usuario };
  }

  listar(): Usuario[] {
    return this.usuarios.map((usuario) => ({ ...usuario }));
  }

  buscarPorId(id: number): Usuario | undefined {
    const usuario = this.usuarios.find((item) => item.id === id);
    return usuario ? { ...usuario } : undefined;
  }

  buscarPorEmail(email: string): Usuario | undefined {
    const usuario = this.usuarios.find((item) => item.email === email);
    return usuario ? { ...usuario } : undefined;
  }

  excluir(id: number): boolean {
    const indice = this.usuarios.findIndex((item) => item.id === id);

    if (indice === -1) {
      return false;
    }

    this.usuarios.splice(indice, 1);
    return true;
  }
}
