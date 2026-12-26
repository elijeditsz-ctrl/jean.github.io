# petit serveur d'essai : mêmes adresses que sur GitHub (/jean.github.io/, /tgvm-videos/…), avec lecture des vidéos par morceaux
import http.server,os,re,sys
os.chdir('/home/claude/sites/www')
class H(http.server.SimpleHTTPRequestHandler):
    protocol_version='HTTP/1.1'
    def log_message(self,*a):
        if len(sys.argv)>2: open(sys.argv[2],'a').write((a[1] if len(a)>1 else '')+' '+(str(a[2]) if len(a)>2 else '')+'\n')
    def do_GET(self):
        r=self.headers.get('Range');p=self.translate_path(self.path.split('?')[0])
        if r and os.path.isfile(p):
            n=os.path.getsize(p);m=re.match(r'bytes=(\d*)-(\d*)',r);a=int(m[1]) if m[1] else max(0,n-int(m[2]));b=int(m[2]) if m[1] and m[2] else n-1;b=min(b,n-1)
            self.send_response(206);self.send_header('Content-Type',self.guess_type(p));self.send_header('Content-Range',f'bytes {a}-{b}/{n}');self.send_header('Content-Length',str(b-a+1));self.send_header('Accept-Ranges','bytes');self.end_headers()
            with open(p,'rb') as f:
                f.seek(a);k=b-a+1
                try:
                    while k>0:
                        d=f.read(min(1<<16,k))
                        if not d: break
                        self.wfile.write(d);k-=len(d)
                except (BrokenPipeError,ConnectionResetError): pass
            return
        try: super().do_GET()
        except (BrokenPipeError,ConnectionResetError): pass
http.server.ThreadingHTTPServer(('127.0.0.1',int(sys.argv[1])),H).serve_forever()
