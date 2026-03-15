const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
const { sql, connectDB } = require("./db");

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

app.use(cors());
app.use(express.json());
app.use(express.static("client"));

connectDB();

app.post("/register", async (req, res) => {
    const { username, password, email } = req.body;

    await sql.query`
        INSERT INTO Users (Username, Password, Email)
        VALUES (${username}, ${password}, ${email})
    `;

    res.send("Register success");
});

app.post("/login", async (req, res) => {
    const { username, password } = req.body;

    const result = await sql.query`
        SELECT * FROM Users
        WHERE Username=${username} AND Password=${password}
    `;

    if (result.recordset.length > 0)
        res.json(result.recordset[0]);
    else
        res.status(401).send("Login failed");
});

io.on("connection", (socket) => {

    socket.on("chat message", async (msg) => {

        await sql.query`
        INSERT INTO Messages (SenderID, ReceiverID, Content)
        VALUES (1, 2, N'${msg}')
        `;

        io.emit("chat message", msg);
    });

});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

