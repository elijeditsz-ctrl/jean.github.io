# fabrique les extensions Chrome (version 3.4) à partir des pages publiées : python3 ext.py dossier_de_sortie
import re,os,json,shutil,sys
R='/home/claude/jean.github.io/';O=sys.argv[1]+'/';A=os.path.dirname(os.path.abspath(__file__))+'/base/'
os.makedirs(O,exist_ok=True)
BG=open(A+'background.js',encoding='utf-8').read()
def jeu(ed,nom,court,ic):
    D=O+'TGV-M-Le-Monde-'+court+'/';shutil.rmtree(D,ignore_errors=True);os.makedirs(D+'game/js');shutil.copytree(A+ic+'/icons',D+'icons')
    s=open(R+ed+'/index.html',encoding='utf-8').read()
    s=re.sub(r'<link rel="(manifest|icon|apple-touch-icon)"[^>]*>\n?','',s)
    n=[0]
    def sort(m):
        a,c=m.group(1),m.group(2)
        if ('serviceWorker' in c or 'tgvmHome' in c) and len(c)<600:return ''
        if 'src=' in a or 'application/json' in a:return m.group(0)
        n[0]+=1;f='js/%02d.js'%n[0];open(D+'game/'+f,'w',encoding='utf-8').write(c);return '<script%s src="%s"></script>'%(a,f)
    s=re.sub(r'<script([^>]*)>(.*?)</script>',sort,s,flags=re.S)
    open(D+'game/index.html','w',encoding='utf-8').write(s if s.lstrip().lower().startswith('<!doctype') else '<!DOCTYPE html>\n'+s)
    if '../forge/lib/web-llm.js' in ''.join(open(D+'game/js/'+f,encoding='utf-8').read() for f in os.listdir(D+'game/js')):
        os.makedirs(D+'forge/lib');shutil.copy(R+'forge/lib/web-llm.js',D+'forge/lib/web-llm.js')
    open(D+'background.js','w',encoding='utf-8').write(BG)
    I={k:'icons/icone-%s.png'%k for k in('16','32','48','128')}
    json.dump({"manifest_version":3,"name":nom,"short_name":court[:12],"version":"3.4.0","description":"TGV M — Le Monde 3.4, dans sa propre fenêtre. Villes, trains, avions, bateaux, entreprises, espace : le grand jeu 3D de Traveler.","minimum_chrome_version":"110","icons":I,"action":{"default_title":"Lancer "+nom,"default_icon":{k:I[k] for k in('16','32','48')}},"background":{"service_worker":"background.js"},"permissions":["storage","unlimitedStorage","tts"],"content_security_policy":{"extension_pages":"script-src 'self' 'wasm-unsafe-eval'; object-src 'self'"}},open(D+'manifest.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
    print(court,n[0],'scripts',sum(os.path.getsize(os.path.join(d,f)) for d,_,F in os.walk(D) for f in F)//1024,'Ko')
jeu('chromebook','TGV M Le Monde','Chromebook','TGV-M-Le-Monde-ChromeOS')
jeu('ultime','TGV M Le Monde ULTIME','ULTIME','TGV-M-Le-Monde-ULTIME-ChromeOS')
D=O+'Forge-Libre/';shutil.rmtree(D,ignore_errors=True);shutil.copytree(R+'forge',D)
m=json.load(open(A+'forge/manifest.json',encoding='utf-8'));m['name']='Forge Libre — IA qui code';m['version']='3.4.0';m['description']='Forge Libre : une IA de code libre sur ton ordinateur, onze jeux instantanés, et tes projets sauvegardés tout seuls.';json.dump(m,open(D+'manifest.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
shutil.copy(A+'forge/background.js',D+'background.js')
s=open(D+'forge.html',encoding='utf-8').read();s=re.sub(r'<link rel="manifest"[^>]*>\n?','',s);s=re.sub(r'<script>if\("serviceWorker".*?</script>\n?','',s,count=1,flags=re.S);s=s.replace('../icon-192.png','icons/icon48.png');k=re.findall(r'<script(?![^>]*src=)[^>]*>',s);print('Forge : scripts restés dans la page',k);open(D+'forge.html','w',encoding='utf-8').write(s)
if os.path.exists(D+'index.html'):os.remove(D+'index.html')
