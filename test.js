const http = require("http");
const server = require("./app");

describe("HTTP szerver teszt", () => {
    let testServer;

    beforeAll(() => {
        testServer = server.listen(9000); // teszt idejére külön port
    });

    afterAll(() => {
        testServer.close();
    });

    test("GET / visszaadja a megfelelő stringet", (done) => {
        http.get("http://localhost:9000/", (res) => {
            let data = "";

            res.on("data", chunk => data += chunk);
            res.on("end", () => {
                expect(res.statusCode).toBe(200);
                expect(data).toBe("this is a return");
                done();
            });
        });
    });
});