import os
import sys
import threading
import socket
from http.server import SimpleHTTPRequestHandler
from socketserver import TCPServer

# Determine base directory (handles PyInstaller bundle or standard python run)
if getattr(sys, 'frozen', False):
    BASE_DIR = sys._MEIPASS
else:
    BASE_DIR = os.path.dirname(os.path.abspath(__file__))

def get_free_port():
    s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    s.bind(('127.0.0.1', 0))
    port = s.getsockname()[1]
    s.close()
    return port

class CustomHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=BASE_DIR, **kwargs)

    def log_message(self, format, *args):
        # Silence console log noise in GUI mode
        pass

def run_server(port):
    with TCPServer(('127.0.0.1', port), CustomHandler) as httpd:
        httpd.serve_forever()

def main():
    import webview

    port = get_free_port()
    # Start embedded web server in background thread
    server_thread = threading.Thread(target=run_server, args=(port,), daemon=True)
    server_thread.start()

    url = f"http://127.0.0.1:{port}/index.html"
    icon_path = os.path.join(BASE_DIR, 'assets', 'icons', 'app_icon.ico')
    if not os.path.exists(icon_path):
        icon_path = None

    # Create PyWebView desktop window
    window = webview.create_window(
        title='Pradeep Sarkari News - Sarkari Job Alert & Result Portal',
        url=url,
        width=1280,
        height=820,
        min_size=(960, 600),
        resizable=True,
        fullscreen=False,
        confirm_close=False,
        background_color='#0F172A'
    )

    # Start the desktop application
    webview.start(debug=False, gui='edgechromium')

if __name__ == '__main__':
    main()
