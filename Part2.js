const http = require("http")
const fs = require("fs")
const path = require("path")

const usersFile = path.join(__dirname, "users.json")

function loadUsers() {
    const raw = fs.readFileSync(usersFile, "utf8")
    if (!raw) return {}
    return JSON.parse(raw)
}

function saveUsers(users) {
    fs.writeFileSync(usersFile, JSON.stringify(users, null, 2))
}

function send(res, code, data) {
    res.writeHead(code, { "Content-Type": "application/json" })
    res.end(JSON.stringify(data))
}

function readBody(req) {
    return new Promise((resolve, reject) => {
        let body = ""
        req.on("data", (chunk) => {
            body += chunk
        })
        req.on("end", () => {
            try {
                resolve(body ? JSON.parse(body) : {})
            } catch (e) {
                reject(e)
            }
        })
        req.on("error", reject)
    })
}

const server = http.createServer(async (req, res) => {
    const url = req.url
    const method = req.method

    if (url === "/user" && method === "POST") {
        try {
            const body = await readBody(req)
            const users = loadUsers()

            for (const id in users) {
                if (users[id].email === body.email) {
                    return send(res, 409, { message: "email already exists" })
                }
            }

            let nextId = 1
            const ids = Object.keys(users)
            if (ids.length > 0) {
                nextId = Math.max(...ids.map(Number)) + 1
            }

            users[nextId] = {
                id: nextId,
                name: body.name,
                age: body.age,
                email: body.email
            }

            saveUsers(users)
            return send(res, 201, { message: "user created", user: users[nextId] })
        } catch (e) {
            return send(res, 400, { message: "invalid body" })
        }
    }

    if (url === "/user" && method === "GET") {
        return send(res, 200, loadUsers())
    }

    const match = url.match(/^\/user\/(\d+)$/)
    if (match) {
        const id = match[1]
        const users = loadUsers()

        if (method === "GET") {
            if (!users[id]) {
                return send(res, 404, { message: "user not found" })
            }
            return send(res, 200, users[id])
        }

        if (method === "DELETE") {
            if (!users[id]) {
                return send(res, 404, { message: "user not found" })
            }
            delete users[id]
            saveUsers(users)
            return send(res, 200, { message: "user deleted" })
        }

        if (method === "PATCH") {
            if (!users[id]) {
                return send(res, 404, { message: "user not found" })
            }
            try {
                const body = await readBody(req)
                if (body.name !== undefined) users[id].name = body.name
                if (body.age !== undefined) users[id].age = body.age
                if (body.email !== undefined) users[id].email = body.email
                saveUsers(users)
                return send(res, 200, { message: "user updated", user: users[id] })
            } catch (e) {
                return send(res, 400, { message: "invalid body" })
            }
        }
    }

    send(res, 404, { message: "not found" })
})

server.listen(3000, () => {
    console.log("server on http://localhost:3000")
})
