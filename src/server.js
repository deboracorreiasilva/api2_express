/* server.js é responsável apenas por iniciar o servidor: Subir o servidor HTTP,
definir a porta, começar a escutar as requisições. Não possui lógica (regra de négocio)
 - não define rota e não configura middleware. */

const app = require('./app');

const PORT = 3000;

app.listen(PORT, /*callback*/ () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});

/* const app = require('./app'); --> importa a aplicação 
Express criada no app.js. 

require('./app') --> Carregue (require) o arquivo app (/app) que está 
nesta mesma (.) pasta

app é uma intância do Express - Se observamos o app.js, 
temos: const express = require('express'); Isso significa:
--> express é uma função de fábrica (factory function) e ao 
ser chamada (express())  cria um objeto configurado que 
representa a aplicação web. Esse objetos possui metodos como
get, post, etc. 

No server.js, quando fazemos: const app = express(), estamos dizendo: 
'Crie uma nova aplicação web e armazene na variável app.'

Então: 
express --> fabrica 
express() --> função que instância um objeto com funções. 
app --> Instância do express(). 

Se não chamarmos express(), não teremos acesso a métodos http, 
por exemplo, já que app armazena: 

app.use()
app.get()
app.post()
app.put()
app.delete()
app.listen()


*/

