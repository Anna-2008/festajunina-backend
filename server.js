// =============================================================
// server.js — Servidor Principal
// =============================================================
// Sistema: Correio Elegante - Festa Junina
// =============================================================
//
// API completa do sistema de Correio Elegante.
//
// Funcionalidades:
// 🌽 Categorias
// 💌 Modelos de correio elegante
// ✉️ Pedidos/mensagens enviadas
// 🔥 Middleware de logs
// 🚨 Tratamento global de erros
// =============================================================

// ─── Dependências ────────────────────────────────────────────

const express = require('express')
const cors = require('cors')

// ─── Middlewares ─────────────────────────────────────────────

const logger = require('./middlewares/logger')
const errorHandler = require('./middlewares/errorHandler')

// ─── Rotas ───────────────────────────────────────────────────

const rotasCategorias = require('./routes/categorias')
const rotasProdutos = require('./routes/produtos')
const rotasPedidos = require('./routes/pedidos')

// ─── Inicialização do App ────────────────────────────────────

const app = express()

// =============================================================
// MIDDLEWARES GLOBAIS
// =============================================================

// Libera acesso da API para o Frontend

app.use(cors())

// Permite receber JSON no body das requisições

app.use(express.json())

// Middleware de logs

app.use(logger)

// =============================================================
// ROTA PRINCIPAL
// =============================================================

app.get('/', (req, res) => {

    res.json({

        sucesso: true,

        mensagem:
            '🌽 Bem-vindo à API do Correio Elegante!'
    })
})

// =============================================================
// ROTAS DA API
// =============================================================

app.use('/api/categorias', rotasCategorias)

app.use('/api/produtos', rotasProdutos)

app.use('/api/pedidos', rotasPedidos)

// =============================================================
// ROTA 404
// =============================================================
// Caso nenhuma rota exista.
// =============================================================

app.use((req, res, next) => {

    res.status(404).json({

        sucesso: false,

        mensagem:
            `💌 A rota '${req.url}' não foi encontrada no arraiá.`
    })
})

// =============================================================
// MIDDLEWARE GLOBAL DE ERROS
// =============================================================

app.use(errorHandler)

// =============================================================
// PORTA DO SERVIDOR
// =============================================================

const PORTA = process.env.PORT || 3000

// =============================================================
// INICIALIZAÇÃO
// =============================================================

app.listen(PORTA, () => {

    console.log('')
    console.log('🌽 ====================================')
    console.log('🌽 API Correio Elegante iniciada!')
    console.log(`🌽 Porta: ${PORTA}`)
    console.log('🌽 ====================================')
    console.log('')

    console.log('💌 ROTAS DISPONÍVEIS')
    console.log('')

    console.log('📂 Categorias')
    console.log('GET    /api/categorias')
    console.log('POST   /api/categorias')
    console.log('')

    console.log('🎉 Produtos / Correios')
    console.log('GET    /api/produtos')
    console.log('GET    /api/produtos/:id')
    console.log('POST   /api/produtos')
    console.log('PUT    /api/produtos/:id')
    console.log('DELETE /api/produtos/:id')
    console.log('')

    console.log('✉️ Pedidos')
    console.log('GET    /api/pedidos')
    console.log('POST   /api/pedidos')
    console.log('')

    console.log('🔥 Teste de erro')
    console.log('GET    /api/produtos/erro-teste')
    console.log('')
})

// ─── Exportação ──────────────────────────────────────────────

module.exports = app