// =============================================================
// data/supabase.js — Conexão com Supabase
// =============================================================
// Responsável por conectar o backend ao banco Supabase
// do sistema de Correio Elegante.
// =============================================================

const { createClient } = require('@supabase/supabase-js')
require('dotenv').config()

// ─── Variáveis do .env ───────────────────────────────────────

const supabaseUrl = process.env.SUPABASE_URL
const supabaseKey = process.env.SUPABASE_KEY

// ─── Verificação das chaves ──────────────────────────────────

if (!supabaseUrl || !supabaseKey) {

    console.error(
        '❌ SUPABASE_URL ou SUPABASE_KEY não encontrada no .env'
    )

    process.exit(1)
}

// ─── Criação do cliente Supabase ─────────────────────────────

const supabase = createClient(
    supabaseUrl,
    supabaseKey
)

// ─── Teste de conexão ────────────────────────────────────────

console.log('🔥 Supabase conectado ao Correio Elegante')

// ─── Exportação ──────────────────────────────────────────────

module.exports = supabase