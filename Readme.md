Este projeto foi desenvolvido como parte dos meus estudos no SESI SENAI. É uma API prática em JavaScript que gerencia usuários utilizando os 4 métodos fundamentais (CRUD) e possui camadas de validação de segurança e integridade de dados.

🚀 Sobre o Projeto
Diferente de sistemas convencionais, este projeto foca na identificação única por e-mail e na autorização via Token para proteger as operações. É um excelente exercício de lógica de backend e manipulação de fluxos de autenticação.

⚙️ Funcionalidades e Regras de Negócio
[x] Métodos CRUD: Implementação completa de GET, POST, UPDATE e DELETE.

[x] Validação de E-mail: O sistema verifica se o e-mail já existe no banco antes de permitir um novo cadastro (evitando duplicidade).

[x] Segurança com Token: Proteção das rotas através da verificação de Token, garantindo que apenas requisições autorizadas sejam processadas.

[x] Persistência de Dados: Integração com banco de dados para armazenamento de Nome e E-mail.

🛠️ Tecnologias Utilizadas
Node.js & Express

JSONWebToken (JWT) para validação de acesso

Banco de Dados: [SQL Server / MySQL]

🏁 Como testar
Clone o repositório.

Instale as dependências com npm install.

Configure sua conexão com o banco de dados.

Utilize o Postman ou Insomnia para enviar as requisições:

No POST, tente cadastrar um e-mail repetido para ver a validação.

Nas rotas protegidas, envie o Token no Header para validar o acesso.