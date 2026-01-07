# Controle de Peso

Este repositório contém o código-fonte de uma aplicação completa para **acompanhamento e controle de peso corporal**. O projeto foi desenvolvido para auxiliar um usuário a monitorar sua evolução de peso ao longo do tempo de forma simples e intuitiva.

O sistema é composto por uma API Backend robusta em Java e um Frontend moderno em Angular.

## 🚀 Tecnologias Utilizadas

### Backend
- **Java 21**
- **Spring Boot 3.2.1**
- **Maven** (Gerenciamento de dependências)

### Frontend
- **Angular 19**
- **Node.js** & **NPM**

## 📋 Pré-requisitos

Para executar este projeto localmente, você precisará ter instalado em sua máquina:
- [JDK 21](https://www.oracle.com/java/technologies/downloads/#java21)
- [Maven](https://maven.apache.org/download.cgi)
- [Node.js](https://nodejs.org/) (versão compatível com Angular 19)
- [Angular CLI](https://angular.io/cli) (instalado globalmente via `npm install -g @angular/cli`)

## 🛠️ Como Executar o Projeto

Siga os passos abaixo para iniciar a aplicação.

### 1. Executando o Backend

Abra um terminal, navegue até a pasta `backend` e execute o comando do Maven:

```bash
cd backend
mvn spring-boot:run
```

O servidor iniciará (por padrão) na porta **8080**.
*Verifique logs para confirmar se iniciou com sucesso.*

### 2. Executando o Frontend

Abra um **novo terminal**, navegue até a pasta `frontend`, instale as dependências (caso seja a primeira vez) e suba o servidor de desenvolvimento:

```bash
cd frontend
npm install  # Apenas na primeira vez
ng serve
```

Após a compilação, acesse a aplicação no navegador através do endereço:
**[http://localhost:4200](http://localhost:4200)**

## 📖 Sobre o Projeto

Este sistema surgiu da necessidade prática de registar pesagens diárias ou semanais, permitindo visualização de histórico a fim de manter o foco na meta de peso desejada.
