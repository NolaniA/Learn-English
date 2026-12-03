from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
import argparse
import webbrowser

if __name__ == '__main__':
    p=argparse.ArgumentParser(description='Run English Zero to Hero locally')
    p.add_argument('--port',type=int,default=8765)
    p.add_argument('--no-browser',action='store_true')
    args=p.parse_args()
    root=Path(__file__).resolve().parent
    with ThreadingHTTPServer(('127.0.0.1',args.port),partial(SimpleHTTPRequestHandler,directory=str(root))) as server:
        url=f'http://127.0.0.1:{args.port}'
        print(f'English Zero to Hero: {url}\nPress Ctrl+C to stop. Keep the same URL to resume progress.',flush=True)
        if not args.no_browser: webbrowser.open(url)
        try: server.serve_forever()
        except KeyboardInterrupt: pass
