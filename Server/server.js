const express = require('express')
const cors = require('cors')
require('dotenv').config()

const app = express()
app.use(cors())
app.use(express.json()) // Permite que o servidor entenda JSON

// Rota de teste
app.get('/api/veiculo', (req, res) => {
    res.json({ kmAtual: 45000 }) //Simulando o que virá do banco de dados
})

const PORTA = process.env.PORTA || 5000
app.listen(PORTA, () => console.log(`Servidor a rodando na porta ${PORTA}`))