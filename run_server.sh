#!/bin/sh
cd "$(dirname "$0")" || exit 1
exec python3 -c '
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
ThreadingHTTPServer.request_queue_size = 64
print("本地主页 http://localhost:8080/   按 Control+C 停止", flush=True)
ThreadingHTTPServer(("127.0.0.1", 8080), SimpleHTTPRequestHandler).serve_forever()
'
