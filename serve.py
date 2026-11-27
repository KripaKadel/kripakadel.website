"""Local preview server for the portfolio.

    python3 serve.py [port]        # or set PORT in the environment

Serves the folder this script lives in. Avoids
http.server's CLI entry point, which calls os.getcwd() at import time and
fails under a restricted working directory.
"""
import functools
import http.server
import os
import socketserver
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else int(os.environ.get("PORT", 4321))


class Handler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # Always serve fresh files while editing.
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def log_message(self, fmt, *args):
        sys.stderr.write("%s %s\n" % (self.address_string(), fmt % args))


socketserver.TCPServer.allow_reuse_address = True
handler = functools.partial(Handler, directory=ROOT)

with socketserver.TCPServer(("127.0.0.1", PORT), handler) as httpd:
    sys.stderr.write("Serving %s at http://127.0.0.1:%d/\n" % (ROOT, PORT))
    httpd.serve_forever()
