const express = require('express')
const { Pool } = require('pg')

const app = express()
const PORT = process.env.PORT || 3000
const pool = new Pool({ connectionString: process.env.DATABASE_URL })

app.get('/', (req, res) => {
  res.json({ mensaje: 'Hola desde Docker', entorno: process.env.NODE_ENV })
})

app.get('/status', (req, res) => {
  res.json({ status: 'ok', version: 2 })
})

app.get('/api/db', async (req, res) => {
  try {
    const result = await pool.query('SELECT current_database() AS nombre, NOW()::text AS hora')
    res.json(result.rows[0])
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

app.listen(PORT, () => console.log(`Servidor en puerto ${PORT}`))
