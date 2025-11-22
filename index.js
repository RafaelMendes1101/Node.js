
const express = require('express')
const app = express();

const port = 3000;

app.get('/', (req, res) => {
    console.log(`Entrou na Raiz!`);
    res.send(`Bem vindo a home`);
});

app.post('/', (req,res) => {
    res.send('Enviando método POST, para inserir dados')
});

app.put('/', (req,res) => {
    res.send('Enviando o método PUT, para atualizar dados')
});

app.delete('/', (req,res) => {
    res.send('Enviando o método delete, para excluir dados')
});


app.listen(port, () => {
    console.log(`Aplicação rodando na porta ${port}`);
});