import http from 'node:http'

const PORT = process.env.PORT || 3001

const students = [
  { id: 101, name: 'Anil Kumar', department: 'CSE', marks: 82 },
  { id: 102, name: 'Bhavya Sri', department: 'ECE', marks: 91 },
  { id: 103, name: 'Charan Teja', department: 'IT', marks: 67 },
]

function sendJson(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json' })
  res.end(JSON.stringify(body))
}

const server = http.createServer((req, res) => {
  const { pathname } = new URL(req.url, `http://${req.headers.host}`)

  if (req.method === 'GET' && pathname === '/students') {
    return sendJson(res, 200, students)
  }

  const match = pathname.match(/^\/students\/(\d+)$/)
  if (req.method === 'GET' && match) {
    const student = students.find((s) => s.id === Number(match[1]))
    return student ? sendJson(res, 200, student) : sendJson(res, 404, { message: 'Student not found' })
  }

  sendJson(res, 404, { message: 'Not found' })
})

server.listen(PORT, () => console.log(`Student server on http://localhost:${PORT}/students`))
