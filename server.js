import http from "node:http";
import {serverStatic} from "./utilities/serverStatic.js";
const PORT = 8000;
const __dirname = import.meta.dirname;

const server = http.createServer(async(req, res) => {
    await serverStatic(req, res, __dirname);
    if (req.method === "POST") {
        handlePost(req, res);
    }
});
server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});