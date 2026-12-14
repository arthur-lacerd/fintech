# Sistema FINTECH

Sistema de controle financeiro desenvolvido ao longo do ano durante o curso de ADS na FIAP, o mesmo compõe funcionalidades de  
criação, edição e remoção de movimentações separadas em despesa ou receita, categorias que podem ser atribuídas a movimentações, criação, edição e alteração de metas financeiras 
e apresentação das informações de movimentações no geral ou por categorias e porcentagem alcançada de metas com um dashboard com saldo real. 
# Tecnologias Usadas

o sistema funciona em 3 partes separadas em containers Docker:

## Back-end (API REST)
- **Java 21** e **Spring Boot 4.1** (Spring Web) para os endpoints REST
- **Spring Data JPA / Hibernate** para o acesso ao banco, com as camadas Model, Repository, Service e Controller
- **Bean Validation** para validar os dados recebidos (retorna 400 quando inválidos)
- **Maven** para gerenciar as dependências e o build

## Banco de dados
- **Oracle Database Free**, executado em container (imagem `gvenzl/oracle-free`)
- Tabelas criadas pelo script `init.sql` na primeira inicialização

## Front-end
- **Next.js 16** (App Router) com **React** e **TypeScript**
- **Tailwind CSS** para o estilo
- Rotas de API do Next funcionando como proxy entre o navegador e a API Spring
- Context API e hooks (`useState`, `useEffect`) para o estado da aplicação

## Infraestrutura
- **Docker** e **Docker Compose**, para subir tudo com um único comando
Back-end: Java 21 + Spring Boot (Maven) + Oracle (Conecxão com o bando daFIAP).
Front-end: Next.js (App Router) + TypeScript + Tailwind.

# Como executar o projeto:


1. Clone o repositório:

```
git clone https://github.com/arthur-lacerd/fintech
```

2. Entre na pasta do projeto:

```
cd fintech
```

3. Suba os serviços (Bando de dados, Api e Front-End):

```
docker compose up
```

4. Abra o navegador em **http://localhost:3000**

## Login de teste
- E-mail: teste@fintech.com
- Senha: teste123

## Endereços

- Front-end | http://localhost:3000
- API-REST  | http://localhost:8080


# Problemas comuns

- **Login dá erro logo após subir:** a API ainda está iniciando. Aguarde o
  `Started FintechApplication` e tente de novo.
- **Porta em uso:** feche o programa que usa a porta 3000, 8080 ou 1521, ou
  altere a porta no `docker-compose.yml`.
