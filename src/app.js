const express = require('express'); 
//Armazena a importação  do framework (função de fábrica) 
// Express. Esse framework vem com a função express().
const app = express(); //Instanciando aplicação web para const app. 

app.use(express.json());
// Registra express.json() -- que é um middleware. 
// COMO ASSIM REGISTRA?

const userRoutes = require('./routes/user.routes');
//Carregue o arquivo user.routes na mesma pasta que foi acessada (routes)
app.use('./users', userRoutes);
//toda rota do userRoutes será prefixada com /users. POR QUÊ?

module.exports = app;
/*Node.js usa um sistema de módulos chamado CommonJS, onde:
    cada arquivo .js é um módulo
    tudo que está em um arquivo é privado
    só fica acessível fora se for exportado
    O module.exports tem essa função de exportar. Tornar visível quando houver uma requisição.
    Então:
    modules.exports = app --> 'Torne visível a constante app para requisições'
    Sendo assim, quando o server.js tentar importar o app.js (const app = require('./app')) 
    para iniciar o servidor a partir dessa aplicação (app.js) ele precisa de algo que permita
    essa importação (e isso quer dizer que aponta para o objeto criado em app.js), 
    que é o modules.exports. 
*/

/* app.js cria e configura a aplicação Express. */

/*O app (que é uma instância de Express) pode definir 
middlewares, rotas e configurar comportamento global.) */

/* express.json() é um middleware (função executada
 entre a requisição e a resposta) que: 

   1. Intercepta a requisição
   2. Lê o body em JSON
   3. Converte para objeto JavaScript
   4. Disponibiliza em req.body 

   COMO ASSIM CONFIGURAR COMPORTAMENTO  GLOBAL?
   QUAL É EXATAMENTE A FUNÇÃO DO MIDDLEWARE SER 
   EXECUTADO ENTRE A REQ E A RES?
   O QUÊ É JSON?
   OQ É REQ.BODY E PQ DEVE RECEBER A LEITURA DO BODY EM OBJETO JS?

 O que NÃO deve estar no app.js:

    app.listen()
    conexão direta com banco
    regras de negócio
    lógica de controller

*/