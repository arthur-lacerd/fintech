# Fintech

Sistema de controle financeiro pessoal desenvolvido durante o curso de Análise e Desenvolvimento de Sistemas (FIAP).

O usuário cria uma conta, registra **movimentações** (receitas e despesas), organiza-as por **categorias**, define **metas financeiras** e acompanha tudo em um painel com saldo, resumo de receitas e despesas e o progresso de cada meta.

## Prévia

| Login                        |
| ---------------------------- |
| ![Login](docs/img/login.png) |
|                              |


| Painel inicial                 |
| ------------------------------ |
| ![Painel](docs/img/inicio.png) |
|                                |

| Movimentações                                |
| -------------------------------------------- |
| ![Movimentações](docs/img/movimentacoes.png) |
|                                              |

| Metas                         |
| ----------------------------  |
| ![Metas](docs/img/metas.png)  |
|                               |

## Funcionalidades

- Cadastro e login de usuários
- Criação, edição e exclusão de movimentações (receita ou despesa, com data e recorrência)
- Categorias que podem ser atribuídas às movimentações
- Criação, edição e exclusão de metas financeiras, com o percentual alcançado
- Painel com saldo atual, totais por tipo e gráfico
- Cada usuário acessa apenas os próprios dados

## Tecnologias

O sistema roda em três serviços, cada um em seu container Docker.

**Back-end (API REST)**
- Java 21 e Spring Boot 4.1 (Spring Web)
- Spring Data JPA / Hibernate, em camadas: Model, Repository, Service e Controller
- Bean Validation (retorna `400` para dados inválidos e `404` para recursos inexistentes)
- Maven

**Banco de dados**
- Oracle Database Free (imagem `gvenzl/oracle-free`)
- Tabelas e dados de exemplo criados na primeira inicialização, pelo `tabelas.sql`

**Front-end**
- Next.js 16 (App Router), React e TypeScript
- Tailwind CSS
- Rotas de API do Next como proxy entre o navegador e a API Spring
- Context API e hooks (`useState`, `useEffect`) para o estado da aplicação

**Infraestrutura**
- Docker e Docker Compose: um único comando sobe banco, API e front-end

## Como executar

**Pré-requisito:** [Docker Desktop](https://www.docker.com/products/docker-desktop/) instalado e **aberto**.

1. Clone o repositório:

```bash
git clone https://github.com/arthur-lacerd/fintech
```

2. Entre na pasta:

```bash
cd fintech
```

3. Suba os serviços (banco de dados, API e front-end):

```bash
docker compose up
```

Na primeira vez, o download das imagens e a inicialização do banco levam alguns minutos.

4. Abra http://localhost:3000

### Login de teste

| E-mail | Senha |
|---|---|
| `teste@fintech.com` | `teste123` |

### Endereços

| Serviço | URL |
|---|---|
| Front-end | http://localhost:3000 |
| API REST | http://localhost:8080 |
| Oracle | `localhost:1521` (serviço `FREEPDB1`) |

### Problemas comuns

- **Login dá erro logo após subir:** a API ainda está iniciando. Aguarde a linha `Started FintechApplication` nos logs e tente de novo.
- **Porta em uso:** feche o programa que usa as portas 3000, 8080 ou 1521, ou altere a porta no `docker-compose.yml`.
- **Recomeçar com o banco limpo:** `docker compose down -v` e depois `docker compose up`.

## Limitações conhecidas e próximos passos

- As senhas ainda são guardadas em texto puro: usar hash (BCrypt)
- O login protege as telas, mas a API não exige token: adicionar autenticação com JWT
- Testes automatizados

## Autor

**Arthur Miguel Lacerda**: [LinkedIn](https://www.linkedin.com/in/arthur-lacerda-28b9ab393) · [GitHub](https://github.com/arthur-lacerd)