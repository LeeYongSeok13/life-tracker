const express = require('express')
const app = express()

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' })
})

app.listen(3000, () => {
    console.log('서버 실행 중:http://localhost:3000/api/health')
})