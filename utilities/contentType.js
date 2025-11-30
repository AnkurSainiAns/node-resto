export function getContentType(extension) {
    const contentTypes = {
        ".js": "application/javascript",
        ".json": "application/json",
        ".html": "text/html",
        ".css": "text/css",
        ".png": "image/png",
        ".jpg": "image/jpeg",
        ".svg": "image/svg+xml",
        ".txt": "text/plain",
        ".gif": "image/gif",
        ".jpeg": "image/jpeg",
        ".xml": "application/xml",
        ".pdf": "application/pdf",
        ".video": "video/mp4",
        ".mp4": "video/mp4",
    };
    return contentTypes[extension.toLowerCase()] || "text/html"};