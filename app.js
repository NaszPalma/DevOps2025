const http = require("http");

const PORT = 8080;

const server = http.createServer((req, res) => {
    if (req.url === "/") {
        res.writeHead(200, { "Content-Type": "text/plain" });
        res.end("this is a return");
    } else {
        res.writeHead(404);
        res.end("Not Found");
    }
});

if (require.main === module) {
    server.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

module.exports = server;
