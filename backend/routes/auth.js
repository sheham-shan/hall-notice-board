const express = require('express')
const router = express.Router()
const jwt = require('jsonwebtoken')

const ADMIN_PASSWORD = 'admin1234'
const JWT_SECRET = process.env.JWT_SECRET || 'secret123'

router.post('/login', (req, res) => {
    const { password } = req.body
    
    if (password !== ADMIN_PASSWORD) {
        return res.status(401).json({ message: 'Wrong password' })
    }
    
    const token = jwt.sign({ role: 'admin' }, JWT_SECRET, { expiresIn: '24h' })
    res.json({ token })
})

module.exports = router