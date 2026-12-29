<div align="center">

# 🔧 Sistema para Oficina Mecânica

**Site com login, cadastro de usuários e controle de funcionários, feito com HTML5, CSS3 e JavaScript puro**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Licença](https://img.shields.io/badge/Licen%C3%A7a-MPL%202.0-brightgreen?style=for-the-badge)

<img src="docs/screenshots/funcionarios.jpg" alt="Tela de cadastro de funcionários" width="850">

</div>

---

## 📑 Sumário

- [Telas](#-telas)
- [Funcionalidades](#-funcionalidades)
- [Como executar](#-como-executar)
- [Fluxo de navegação](#-fluxo-de-navegação)
- [Estrutura do projeto](#-estrutura-do-projeto)
- [Onde os dados ficam](#-onde-os-dados-ficam)
- [Licença](#-licença)

## 📸 Telas

| Login | Cadastro de usuário |
|:-----:|:-------------------:|
| <img src="docs/screenshots/login.jpg" alt="Tela de login" width="420"> | <img src="docs/screenshots/cadastro.jpg" alt="Tela de cadastro de usuário" width="420"> |

| Edição de funcionário | No celular |
|:---------------------:|:----------:|
| <img src="docs/screenshots/edicao.jpg" alt="Janela de edição de funcionário" width="560"> | <img src="docs/screenshots/celular.jpg" alt="Versão para celular" width="220"> |

## ✨ Funcionalidades

**Acesso**

- 👤 Cadastro de usuário com validação em tempo real
- 🚫 Bloqueio de nomes de usuário repetidos
- 👁️ Botão para mostrar ou ocultar a senha
- 🔐 Páginas internas acessíveis somente após o login
- ⌨️ Envio dos formulários com a tecla <kbd>Enter</kbd>

**Funcionários**

- ➕ Inclusão de nome, função e salário
- ✏️ Edição dos registros
- 🗑️ Exclusão com pedido de confirmação
- 💰 Salário exibido em reais (`R$ 3.450,50`)

## 🚀 Como executar

Não há dependências para instalar nem etapa de compilação.

```bash
git clone https://github.com/felipeantoniofox/Site-para-Oficina-Mec-nica-criado-utilizando-HTML5-Javascript.git
cd Site-para-Oficina-Mec-nica-criado-utilizando-HTML5-Javascript
```

Depois, abra o arquivo `pages/signin.html` no navegador. Se preferir um servidor local:

```bash
python -m http.server 8000
# acesse http://localhost:8000/pages/signin.html
```

> 💡 Os ícones e as fontes são carregados pela internet.

### Primeiro acesso

1. Clique em **Cadastre-se**.
2. Preencha os campos respeitando os mínimos abaixo.
3. Entre com o usuário e a senha criados.

| Campo | Mínimo |
|-------|:------:|
| Nome | 3 caracteres |
| Usuário | 5 caracteres |
| Senha | 6 caracteres |

## 🧭 Fluxo de navegação

```mermaid
flowchart LR
    C[Cadastro] --> L[Login]
    L -- credenciais corretas --> F[Funcionários]
    L -- sem conta --> C
    F -- Sair --> L
    I[Página inicial] -- sem sessão --> L
    I -- com sessão --> F
```

## 📂 Estrutura do projeto

```text
.
├── index.html               # Página inicial (saudação ao usuário)
├── pages/
│   ├── signin.html          # Login
│   ├── signup.html          # Cadastro de usuário
│   └── funcionarios.html    # Controle de funcionários
├── assets/
│   ├── css/                 # signin.css, signup.css, crud.css
│   ├── js/                  # index.js, signin.js, signup.js, crud.js
│   └── images/              # Imagens de fundo
├── docs/screenshots/        # Capturas de tela deste README
├── LICENSE
└── README.md
```

## 💾 Onde os dados ficam

Tudo é salvo no `localStorage` do próprio navegador. Não há servidor nem banco de dados.

| Chave | Conteúdo |
|-------|----------|
| `listaUser` | Usuários cadastrados |
| `userLogado` | Nome e usuário da sessão atual |
| `token` | Marcador de sessão |
| `dbfunc` | Lista de funcionários |

> ⚠️ **Projeto de estudo.** O login acontece apenas no navegador e as senhas são guardadas em texto puro. Não use senhas reais. Para uso em uma oficina de verdade, seria preciso um back-end com autenticação e banco de dados.

## 📄 Licença

Distribuído sob a [Mozilla Public License 2.0](LICENSE).

---

<div align="center">

Publicado por [@felipeantoniofox](https://github.com/felipeantoniofox)

</div>
