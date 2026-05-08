// =============================================================
// routes/categorias.js — Rotas de Categorias
// =============================================================
// Sistema: Correio Elegante - Festa Junina
// =============================================================

const express = require('express')

// ─── Router ──────────────────────────────────────────────────

const router = express.Router()

// ─── Supabase ────────────────────────────────────────────────

const supabase = require('../data/supabase')

// =============================================================
// [GET] /api/categorias
// =============================================================
// Retorna todas as categorias do Correio Elegante.
//
// Exemplos:
// - Romântico
// - Engraçado
// - Amizade
// - Anônimo
// =============================================================

router.get('/', async (req, res, next) => {

    try {

        const { data, error } = await supabase
            .from('categorias')
            .select('*')
            .order('id', { ascending: true })

        if (error) {
            throw error
        }

        res.json(data)

    } catch (err) {

        next(err)
    }
})

// =============================================================
// [POST] /api/categorias
// =============================================================
// Cria uma nova categoria para o Correio Elegante.
//
// Exemplo:
// {
//   "nome": "Declaração"
// }
// =============================================================

router.post('/', async (req, res, next) => {

    try {

        const { nome } = req.body

        // ─── Validação ───────────────────────────────────────

        if (!nome) {

            return res.status(400).json({

                sucesso: false,
                mensagem: '🌽 O nome da categoria é obrigatório.'
            })
        }

        // ─── Inserção ────────────────────────────────────────

        const { data, error } = await supabase
            .from('categorias')
            .insert([
                { nome }
            ])
            .select()

        if (error) {
            throw error
        }

        // ─── Resposta ────────────────────────────────────────

        res.status(201).json({

            sucesso: true,

            mensagem:
                '💌 Categoria criada com sucesso!',

            categoria: data[0]
        })

    } catch (err) {

        next(err)
    }
})

// ─── Exportação ──────────────────────────────────────────────

module.exports = router