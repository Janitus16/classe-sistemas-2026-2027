const { Router } = require("express");
const path = require("path");
const router = Router();

router.get("/", (req, res) =>
{
    res.sendFile(path.resolve(__dirname + "/../public/chat.html"));
});

const io = app.get("io");

var rooms = [];

// Envía el resumen de salas (sin contraseñas). Por defecto a todos.
function SendRoomsListResume(target = io)
{
    var roomsResumeList = [];

    for (const room of rooms) {
        roomsResumeList.push({
            id: room.id,
            name: room.name,
            havePassword: room.password.length != 0
        });
    }

    target.emit("RoomsListUpdate", roomsResumeList);
}

io.on("connection", (socket) =>
{
    var adress = socket.request.connection;
    console.log("Socket conected with ip:port--> " +
        adress.remoteAddress + ":" + adress.remotePort);

    socket.on("Request_TryLogin", (loginData) =>
    {
        console.log("Try Login with data: ", loginData);

        app.get("bdd").query("call Login(?,?);",
            [loginData.username, loginData.password],
            (error, result, fields) =>
            {
                if (error) {
                    console.log(error);
                    socket.emit("Response_TryLogin", { success: false, error: 500 });
                    return;
                }

                var res = result[0][0];

                if (res && res.success) {
                    socket.emit("Response_TryLogin", res);
                    SendRoomsListResume(socket); // que vea las salas ya creadas
                } else {
                    socket.emit("Response_TryLogin", { success: false });
                }
            });
    });

    socket.on("Request_CreateRoomWithName", (roomName) =>
    {
        var room = {
            id: rooms.length,
            name: roomName,
            messagesList: [],
            password: ""
        };

        rooms.push(room);
        SendRoomsListResume();
    });

    socket.on("Request_TryEnterRoom", (roomId) =>
    {
        if (roomId < 0 || roomId >= rooms.length) {
            socket.emit("Response_TryEnterRoom", { error: "Incorrect ID" });
            return;
        }

        var room = rooms[roomId];
        socket.join(room.id);

        socket.emit("Response_TryEnterRoom", {
            success: "OK",
            room: {
                id: room.id,
                name: room.name,
                messagesList: room.messagesList
            }
        });
    });

    socket.on("ClientMessage", (messageData) =>
    {
        var room = rooms[messageData.roomId];
        if (!room) return;

        room.messagesList.push(messageData);

        io.to(room.id).emit("ServerMessageToClient", messageData);
    });
});

module.exports = router;