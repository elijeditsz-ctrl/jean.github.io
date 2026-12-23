import sys,json,urllib.request,os
PORT=os.environ.get('LVPORT','8790')
def call(**q):
    import socket,subprocess
    try: socket.create_connection(('127.0.0.1',int(PORT)),2).close()
    except OSError:
        subprocess.run(['bash','/home/claude/atelier/servers.sh'],capture_output=True)
        if q.get('c')!='load': print('BANC ARRÊTÉ (relancé) : recharger la page');sys.exit(3)
    r=urllib.request.urlopen(urllib.request.Request(f'http://127.0.0.1:{PORT}/',data=json.dumps(q).encode()),timeout=1500).read();return json.loads(r)
if __name__=='__main__':
    a=sys.argv[1:];c=a[0]
    if c=='load': o=call(c='load',ed=a[1],w=int(a[2]) if len(a)>2 else 1280,h=int(a[3]) if len(a)>3 else 720,mobile='mobile' in a[4:])
    elif c=='xload': o=call(c='load',ed=a[1],extra=open(a[2]).read())
    elif c=='js': o=call(c='js',code=a[1])
    elif c=='ev': o=call(c='ev',code=a[1] if a[1]!='-' else sys.stdin.read())
    elif c=='file': o=call(c='ev',code=open(a[1],encoding='utf-8').read())
    elif c=='shot': os.makedirs(os.path.dirname(a[1]) or '.',exist_ok=True);o=call(c='shot',path=os.path.abspath(a[1]))
    elif c=='heap': o=call(c='heap',path=os.path.abspath(a[1]))
    elif c=='logs': o=call(c='logs',n=int(a[1]) if len(a)>1 else 30)
    else: o=call(c=c)
    print(o if isinstance(o,str) else json.dumps(o,ensure_ascii=False,indent=None)[:6000])
