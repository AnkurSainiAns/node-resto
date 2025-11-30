import path from "node:path";
import fs from "node:fs/promises";
import { sendResponse } from "./sendResponse.js";
import { getContentType } from "./contentType.js";

export async function serverStatic(req, res, baseDir) {
    let filePath = path.join(baseDir, req.url === "/" ? "index.html" : req.url);
    try {
        const data = await fs.readFile(filePath);
        const ext = path.extname(filePath);
        const contentType = getContentType(ext);
        sendResponse(res, 200, contentType, data);
    } catch (error) {
        sendResponse(res, 404, "text/plain", "404 Not Found");
    }
}
