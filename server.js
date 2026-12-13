// Servidor estático mínimo (sem dependências) para o Cypress Playground local.
// Qualquer rota sem extensão devolve o index.html (SPA com History API).
const http = require('http')
const fs = require('fs')
const path = require('path')

const PORT = process.env.PORT || 3000
const ROOT = path.join(__dirname, 'app')

const TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.ico': 'image/x-icon'
}

http.createServer((req, res) => {
    const urlPath = decodeURIComponent(req.url.split('?')[0])
    let file = path.normalize(path.join(ROOT, urlPath))

    if (!file.startsWith(ROOT)) {
        res.writeHead(403).end()
        return
    }

    if (!path.extname(file) || !fs.existsSync(file)) {
        file = path.join(ROOT, 'index.html')
    }

    fs.readFile(file, (err, data) => {
        if (err) {
            res.writeHead(404).end('Not found')
            return
        }
        res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' })
        res.end(data)
    })
}).listen(PORT, () => {
    console.log(`Cypress Playground rodando em http://localhost:${PORT}`)
})
