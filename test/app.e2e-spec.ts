import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from '../src/app.module';
import { Usuario } from '../src/usuarios/entities/usuario.entity';

describe('API de usuários (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        forbidNonWhitelisted: true,
        transform: true,
        whitelist: true,
      }),
    );
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('executa o fluxo completo da atividade', async () => {
    const criacao = await request(app.getHttpServer())
      .post('/usuarios')
      .send({
        nome: 'Caio Scandiuzzi',
        email: 'caio.scandiuzzi@email.com.br',
      })
      .expect(201);

    const usuarioCriado = criacao.body as Usuario;
    const id = usuarioCriado.id;

    await request(app.getHttpServer())
      .get('/usuarios')
      .expect(200, [usuarioCriado]);
    await request(app.getHttpServer())
      .get(`/usuarios/${id}`)
      .expect(200, usuarioCriado);
    await request(app.getHttpServer()).delete(`/usuarios/${id}`).expect(204);
    await request(app.getHttpServer()).get(`/usuarios/${id}`).expect(404);
  });
});
