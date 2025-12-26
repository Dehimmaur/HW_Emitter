import { createServer } from "http";
import {addUser, getAllUsers, removeUser, updateUser, type User} from "./model/users.js";
import {emitter} from "./events.emitter.js";
import type {IncomingMessage} from "node:http";


const PORT = 3005;
// const server = createServer((req, res) => {
//     res.write("Hello World!\n");
//     res.write("Hello Carmiel!");
//     res.end();
// });
//
// server.listen(PORT, () => {
//     console.log(`Server started on http://localhost:${PORT}`);
// })


/*
GET/ -> Hello
GET/api/users -> list of users
POST/api/users -> add user
DELETE/api/users -> delete user by id
PUT/api/users -> update user by id

GET/api/users?userId=<number> -> user by id
 */

function parseBody<T>(req: IncomingMessage): Promise<T> { // 🔥 <T> + Promise<T>
    return new Promise((resolve, reject) => {
        let body = "";

        req.on("data", chunk => {
            body += chunk.toString();
        });

        req.on("end", () => {
            if (!body) {
                return resolve({} as T); // 🔥 приведение типа
            }

            try {
                resolve(JSON.parse(body) as T); // 🔥 cast к T
            } catch {
                reject(new Error("Invalid JSON body"));
            }
        });
    });
}

const myServer = createServer(async (req, res) => {
    const{url, method} = req;
    console.log("Request: ", JSON.stringify(url), method);

    const parsedUrl = new URL(url??"/", "http://localhost:" + PORT);
    const pathname = parsedUrl.pathname;
    const userIdParam = parsedUrl.searchParams.get("userId");


    try {
        if (pathname === "/" && method === "GET") {
            res.writeHead(200, {"Content-Type": "text/html"});
            res.end("Hello Carmiel!");
            return;
        }
        if (pathname === "/api/users" && method === "GET") {
            if (userIdParam) {
                const userId = Number(userIdParam);
                if (Number.isNaN(userId)) {
                    res.writeHead(400, { "Content-Type": "application/json" });
                    return res.end(JSON.stringify({ message: "userId must be a number" }));
                }
                const users = getAllUsers();
                const user = users.find(u => u.id === userId);
                if (!user) {
                    res.writeHead(404, { "Content-Type": "application/json" });
                    return res.end(JSON.stringify({ message: "User not found" }));
                }
                res.writeHead(200, { "Content-Type": "application/json" });
                return res.end(JSON.stringify(user));
            }
            const users = getAllUsers();
            res.writeHead(200, { "Content-Type": "application/json" });
            return res.end(JSON.stringify(users));
        }
        if (pathname === "/api/users/" && method === "POST") {
            const body = (await parseBody(req)) as User;
            const isSuccess = addUser(body);
            if (isSuccess) {
                res.writeHead(200, {"Content-Type": "text/html"});
                res.end("User was added successfully!");
                emitter.emit("userCreated");
            } else {
                res.writeHead(409, {"Content-Type": "text/html"});
                res.end("User already exists!");
            }
        }
        if (pathname === "/api/users" && method === "DELETE") {
            if (!userIdParam) {
                res.writeHead(400, { "Content-Type": "application/json" });
                return res.end(JSON.stringify({ message: "userId is required" }));
            }

            const isDeleted = removeUser(Number(userIdParam));

            if (!isDeleted) {
                res.writeHead(404, { "Content-Type": "application/json" });
                return res.end(JSON.stringify({ message: "User not found" }));
            }

            res.writeHead(200, { "Content-Type": "application/json" });
            return res.end(JSON.stringify({ message: "User deleted" }));
            emitter.emit("userDeleted");
        }
        if (pathname === "/api/users" && method === "PUT") {
            if (!userIdParam) {
                res.writeHead(400, { "Content-Type": "application/json" });
                return res.end(JSON.stringify({ message: "userId is required" }));
            }

            const body = await parseBody<Partial<User>>(req);
            const updatedUser = updateUser(Number(userIdParam), body);

            if (!updatedUser) {
                res.writeHead(404, { "Content-Type": "application/json" });
                return res.end(JSON.stringify({ message: "User not found" }));
            }

            res.writeHead(200, { "Content-Type": "application/json" });
            return res.end(JSON.stringify(updatedUser));
            emitter.emit("userUpdated");
        }
    } catch (e) {
        console.error("Server error", e);
        res.writeHead(500, {"Content-Type": "text/html"});
        res.end("Internal Server Error");
    }

});

myServer.on("error", (err: NodeJS.ErrnoException) => {
    if (err.code === "EADDRINUSE") {
        console.warn(`⚠️ Port ${PORT} busy, trying ${PORT + 1}`);
        myServer.listen(PORT + 1);
    } else {
        console.error("Server error:", err);
        process.exit(1);
    }
});

myServer.listen(PORT, () => {
    console.log("Server listening on http://localhost:" + PORT);

});















