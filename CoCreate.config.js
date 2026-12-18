module.exports = {
    "organizationId": "",
    "key": "",
    "host": "",
    "sources": [
        {
            "array": "files",
            "object": {
                "name": "index.html",
                "path": "/docs/docs",
                "pathname": "/docs/docs/index.html",
                "src": "{{./docs/index.html}}",
                "host": [
                    "*"
                ],
                "directory": "docs",
                "content-type": "{{content-type}}",
                "public": "true"
            }
        }
    ]
};