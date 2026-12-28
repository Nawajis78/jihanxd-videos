import http.server,functools
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
    def end_headers(s): s.send_header('Cache-Control','no-store'); super().end_headers()
H.extensions_map['.js']='text/javascript'
http.server.ThreadingHTTPServer(('127.0.0.1',8124),functools.partial(H,directory='/home/claude/film2')).serve_forever()
