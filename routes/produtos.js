// =============================================================
// routes/produtos.js — Rotas de Produtos
// =============================================================
// Sistema: Correio Elegante - Festa Junina
// =============================================================
//
// CRUD COMPLETO DOS TIPOS DE CORREIO ELEGANTE
//
// Create → Criar mensagem/modelo
// Read   → Listar
// Update → Atualizar
// Delete → Remover
// =============================================================

const express = require('express')

const router = express.Router()

const supabase = require('../data/supabase')

// =============================================================
// [GET] /api/produtos/erro-teste
// =============================================================
// Rota apenas para testar o middleware de erro.
// =============================================================

router.get('/erro-teste', (req, res) => {

    throw new Error(
        '🔥 O Correio Elegante tropeçou na fogueira!'
    )
})

// =============================================================
// [GET] /api/produtos
// =============================================================
// Lista todos os modelos de correio elegante.
//
// Filtro opcional:
// ?categoriaId=1
// =============================================================

router.get('/', async (req, res, next) => {

    try {

        const { categoriaId } = req.query

        let consulta = supabase
            .from('produtos')
            .select('*')

        // ─── Filtro por categoria ────────────────────────────

        if (categoriaId) {

            consulta = consulta.eq(
                'categoria_id',
                categoriaId
            )
        }

        // ─── Busca ───────────────────────────────────────────

        const { data, error } = await consulta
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
// [GET] /api/produtos/:id
// =============================================================
// Busca um correio elegante específico.
// =============================================================

router.get('/:id', async (req, res, next) => {

    try {

        const { id } = req.params

        const { data, error } = await supabase
            .from('produtos')
            .select('*')
            .eq('id', id)
            .maybeSingle()

        if (error) {
            throw error
        }

        if (data) {

            res.json(data)

        } else {

            res.status(404).json({

                sucesso: false,

                mensagem:
                    '💌 Correio elegante não encontrado.'
            })
        }

    } catch (err) {

        next(err)
    }
})

// =============================================================
// [POST] /api/produtos
// =============================================================
// Cria um novo modelo de Correio Elegante.
//
// Exemplo:
//
// {
//   "categoria_id": 1,
//   "nome": "Correio Romântico",
//   "descricao": "Envie uma declaração apaixonada.",
//   "preco": 5,
//   "imagem": "romantico.png"
// }
// =============================================================

router.post('/', async (req, res, next) => {

    try {

        const {
            categoria_id,
            nome,
            descricao,
            preco,
            imagem
        } = req.body

        // ─── Validação ───────────────────────────────────────

        if (!nome || !descricao) {

            return res.status(400).json({

                sucesso: false,

                mensagem:
                    '🌽 Nome e descrição são obrigatórios.'
            })
        }

        // ─── Inserção ────────────────────────────────────────

        const { data, error } = await supabase
            .from('produtos')
            .insert([
                {
                    categoria_id,
                    nome,
                    descricao,
                    preco,
                    imagem
                }
            ])
            .select()

        if (error) {
            throw error
        }

        res.status(201).json({

            sucesso: true,

            mensagem:
                '💌 Modelo de correio criado com sucesso!',

            produto: data[0]
        })

    } catch (err) {

        next(err)
    }
})

// =============================================================
// [PUT] /api/produtos/:id
// =============================================================
// Atualiza um modelo de Correio Elegante.
// =============================================================

router.put('/:id', async (req, res, next) => {

    try {

        const { id } = req.params

        const { data, error } = await supabase
            .from('produtos')
            .update(req.body)
            .eq('id', id)
            .select()

        if (error) {
            throw error
        }

        if (data && data.length > 0) {

            res.json({

                sucesso: true,

                mensagem:
                    '🌽 Correio elegante atualizado!',

                produto: data[0]
            })

        } else {

            res.status(404).json({

                sucesso: false,

                mensagem:
                    '💌 Correio elegante não encontrado.'
            })
        }

    } catch (err) {

        next(err)
    }
})

// =============================================================
// [DELETE] /api/produtos/:id
// =============================================================
// Remove um modelo de Correio Elegante.
// =============================================================

router.delete('/:id', async (req, res, next) => {

    try {

        const { id } = req.params

        const { error } = await supabase
            .from('produtos')
            .delete()
            .eq('id', id)

        if (error) {
            throw error
        }

        res.json({

            sucesso: true,

            mensagem:
                '🔥 Correio elegante removido com sucesso.'
        })

    } catch (err) {

        next(err)
    }
})

// ─── Exportação ──────────────────────────────────────────────

module.exports = router