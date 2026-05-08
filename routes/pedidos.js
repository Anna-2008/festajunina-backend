// =============================================================
// routes/pedidos.js — Rotas de Pedidos
// =============================================================
// Sistema: Correio Elegante - Festa Junina
// =============================================================

const express = require('express')

const router = express.Router()

const supabase = require('../data/supabase')

// =============================================================
// [GET] /api/pedidos
// =============================================================
// Lista todas as mensagens enviadas no Correio Elegante.
// =============================================================

router.get('/', async (req, res, next) => {

    try {

        const { data, error } = await supabase
            .from('pedidos')
            .select('*')
            .order('id', { ascending: false })

        if (error) {
            throw error
        }

        res.json(data)

    } catch (err) {

        next(err)
    }
})

// =============================================================
// [POST] /api/pedidos
// =============================================================
// Cria um novo Correio Elegante.
//
// Exemplo:
//
// {
//   "destinatario": "Amanda",
//   "remetente": "Anônimo",
//   "mensagem": "Você está linda hoje! ❤️",
//   "categoria": "Romântico"
// }
// =============================================================

router.post('/', async (req, res, next) => {

    try {

        const {
            destinatario,
            remetente,
            mensagem,
            categoria
        } = req.body

        // ─── Validação ───────────────────────────────────────

        if (!destinatario || !mensagem) {

            return res.status(400).json({

                sucesso: false,

                mensagem:
                    '💌 Destinatário e mensagem são obrigatórios.'
            })
        }

        // ─── Inserção no Supabase ────────────────────────────

        const { data, error } = await supabase
            .from('pedidos')
            .insert([
                {
                    destinatario,
                    remetente,
                    mensagem,
                    categoria
                }
            ])
            .select()

        if (error) {
            throw error
        }

        // ─── Resposta ────────────────────────────────────────

        res.status(201).json({

            sucesso: true,

            mensagem:
                '🌽 Correio elegante enviado com sucesso!',

            pedido: data[0]
        })

    } catch (err) {

        next(err)
    }
})

// ─── Exportação ──────────────────────────────────────────────

module.exports = router