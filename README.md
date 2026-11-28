# 🚗 Locadora de Veículos API

API REST desenvolvida em **NestJS**, **TypeORM** e **PostgreSQL** para gerenciar o cadastro de veículos e o ciclo completo de locações e devoluções de uma frota, executada exclusivamente em ambiente containerizado com **Docker**.

---

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter instalado e ativo em sua máquina:
- [Docker](https://www.docker.com)
- [Git](https://git-scm.com)
- [Postman](https://postman.com) ou [Insomnia](https://insomnia.rest) (para testar as requisições via coleção pronta)

> **Nota:** Este projeto foi configurado para rodar **exclusivamente dentro do Docker**. Não é necessário instalar Node.js ou PostgreSQL localmente na máquina.

---

## 🚀 Como rodar o projeto

### 1. Clonar o repositório
```bash
git clone https://github.com/JoaoPedroDelguingaro/locadora-veiculos-api.git
cd locadora-veiculos-api
```

### 2. Construir e subir os containers (API + PostgreSQL)
Com o Docker em execução, rode o comando abaixo na raiz do projeto:
```bash
docker compose up --build
```
*(Opcional: para rodar em segundo plano e liberar o terminal, utilize `docker compose up --build -d`)*

### 3. Acessar a API
Assim que os containers da aplicação (`app`) e do banco de dados (`db`) inicializarem, a API estará disponível em:
```text
http://localhost:3000
```

### 4. Encerrar a execução
Para parar e remover os containers ao finalizar:
```bash
docker compose down
```
*(Caso queira apagar também os dados persistidos no banco PostgreSQL, execute `docker compose down -v`)*

---

## 🧪 Testando com o Postman ou Insomnia

O repositório inclui o arquivo **`locadora-api-v2.postman_collection.json`** na raiz do projeto contendo todas as requisições organizadas nas pastas **Veículos** e **Locações** com URLs diretas (`http://localhost:3000`):

1. Abra o **Postman** ou o **Insomnia**.
2. Clique em **Import** (Importar) e selecione o arquivo **`locadora-api-v2.postman_collection.json`** na pasta do projeto.
3. Todas as rotas e corpos JSON já estarão prontos para testar com um clique.

---

## 🛠️ Tecnologias Utilizadas

- **Node.js (v20+) & TypeScript** — Linguagem e runtime com tipagem estática
- **NestJS 11** — Framework backend modular e orientado a injeção de dependência
- **PostgreSQL 16** — Banco de dados relacional containerizado (`host: db`)
- **TypeORM** — Persistência de dados desacoplada via `EntitySchema`
- **Docker & Docker Compose** — Containerização e orquestração da API e do banco de dados

---

## 🏗️ Arquitetura e Desenvolvimento da API

A API foi desenvolvida sob o padrão arquitetural de **Camadas Fechadas (Closed Layers)** combinado aos princípios **SOLID** (com destaque para a **Inversão de Dependência - DIP**):

- **Camadas Fechadas:** Cada camada comunica-se apenas com a camada adjacente ou com as abstrações do domínio, impedindo que regras HTTP ou de banco vazem para o núcleo da aplicação.
- **Domínio Puro:** As entidades (`Veiculo` e `Locacao`) são classes TypeScript puras, livres de decorators de framework (`@Entity`, `@Column`).
- **Mapeamento via `EntitySchema`:** Toda a configuração relacional (tabelas `veiculos` e `locacoes`, colunas em `snake_case` e tipos `decimal`) fica isolada na camada de infraestrutura.
- **Inversão de Dependência (DIP):** Os serviços dependem exclusivamente das interfaces `IVeiculoRepository` e `ILocacaoRepository`, recebendo as implementações concretas do TypeORM via injeção de dependência no `AppModule`.
- **DTOs de Entrada e Saída:** Os dados recebidos e retornados pelas rotas são validados e formatados por DTOs dedicados (incluindo formatação monetária em `R$`).

### 📂 Organização de Pastas

```text
locadora/
├── src/
│   ├── domain/                                # Camada de Domínio (núcleo puro)
│   │   ├── entities/                          # Entidades sem acoplamento de framework
│   │   │   ├── locacao.ts
│   │   │   └── veiculo.ts
│   │   └── repositories/                      # Contratos (interfaces) dos repositórios
│   │       ├── ILocacaoRepository.ts
│   │       └── IVeiculoRepository.ts
│   │
│   ├── service/                               # Camada de Aplicação / Regras de Negócio
│   │   ├── locacao.service.ts
│   │   └── veiculo.service.ts
│   │
│   ├── infra/                                 # Camada de Infraestrutura (persistência)
│   │   ├── banco.ts                           # Conexão TypeORM com PostgreSQL (host: db)
│   │   ├── repositories/                      # Implementações concretas dos repositórios
│   │   │   ├── typeorm-locacao.repository.ts
│   │   │   └── typeorm-veiculo.repository.ts
│   │   └── schemas/                           # Mapeamento de tabelas via EntitySchema
│   │       ├── locacao.schema.ts
│   │       └── veiculo.schema.ts
│   │
│   ├── presentation/                          # Camada de Apresentação (HTTP)
│   │   ├── controllers/                       # Controladores REST
│   │   │   ├── locacao.controller.ts
│   │   │   └── veiculo.controller.ts
│   │   └── dtos/                              # Objetos de transferência de dados
│   │       ├── cria-locacao.dto.ts
│   │       ├── cria-veiculo.ts
│   │       ├── locacao.dto.ts
│   │       └── veiculo.dto.ts
│   │
│   ├── app.module.ts                          # Módulo raiz e configuração de providers
│   └── main.ts                                # Inicialização do servidor (porta 3000)
│
├── Dockerfile                                 # Build da imagem da aplicação NestJS
├── docker-compose.yml                         # Orquestração dos containers (app e db)
├── .dockerignore                              # Arquivos ignorados no contexto do Docker
├── locadora-api-v2.postman_collection.json    # Coleção de requisições para Postman/Insomnia
├── package.json                               # Dependências e scripts
└── tsconfig.json                              # Configuração do compilador TypeScript
```

---

## ⚙️ Regras de Negócio

- **Cadastro e Consulta de Veículos:** Todo veículo cadastrado inicia automaticamente como disponível (`disponivel = true`). A placa é normalizada em letras maiúsculas (`uppercase`) e não é permitido cadastrar dois veículos com a mesma placa (`409 Conflict`).
- **Validação de Aluguel:** Não é permitido alugar um veículo inexistente (`404 Not Found`) ou que já esteja alugado (`400 Bad Request`).
- **Cálculo Automático da Locação:** Ao registrar uma locação, o sistema calcula o valor total (`valorDiaria * dias`), inicia a locação como ativa (`ativa = true`) e marca o veículo como indisponível (`disponivel = false`).
- **Devolução e Encerramento:** Não é permitido devolver uma locação inexistente (`404 Not Found`) ou já encerrada (`400 Bad Request`). Ao concluir a devolução, a locação é encerrada (`ativa = false`) e o veículo volta a ficar disponível na frota (`disponivel = true`).

---

## 🛣️ Endpoints Principais

### Veículos (`/veiculos`)

| Método | Rota | Descrição |
| :--- | :--- | :--- |
| `POST` | `/veiculos` | Cadastra um novo veículo (`modelo`, `placa`, `valorDiaria`) |
| `GET` | `/veiculos` | Lista todos os veículos cadastrados |
| `GET` | `/veiculos/:id` | Busca os detalhes de um veículo pelo ID |

**Exemplo de corpo (JSON) para `POST /veiculos`:**
```json
{
  "modelo": "Toyota Corolla",
  "placa": "ABC-1234",
  "valorDiaria": 150.00
}
```

---

### Locações (`/locacoes`)

| Método | Rota | Descrição |
| :--- | :--- | :--- |
| `POST` | `/locacoes` | Realiza o aluguel de um veículo disponível (`veiculoId`, `nomeCliente`, `dias`) |
| `GET` | `/locacoes` | Lista todas as locações registradas |
| `PUT` | `/locacoes/:id/devolver` | Registra a devolução do veículo e encerra a locação |

**Exemplo de corpo (JSON) para `POST /locacoes`:**
```json
{
  "veiculoId": 1,
  "nomeCliente": "João Silva",
  "dias": 3
}
```
