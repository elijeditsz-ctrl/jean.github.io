import re
s=open('/home/claude/jean.github.io/chromebook/index.html',encoding='utf-8').read()
i=s.index('<title>');tete=s[:i]
s='<!DOCTYPE html>\n<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n<title>TGV M — Le Monde · Final</title>\n<meta name="claude:search" content="Jeu 3D en monde ouvert « TGV M — Le Monde », version 3.8 : on conduit son personnage, prend le TGV M et la SYMPHOR, visite vingt et une grandes villes avec leurs monuments géants, sur une carte de 100 000 km², crée des entreprises face à des concurrents, vole jusqu’à la station spatiale et nage au milieu des coraux. Simulation ferroviaire et jeu de vie en ville.">\n'+s[s.index('</title>',i)+9:]
s=s.replace('</title>\n','</title>\n',1)
lien='<style>#tgvmHome{position:fixed;top:8px;left:calc(50% - 230px);z-index:99999;font:700 13px system-ui,sans-serif;color:#fff;background:rgba(10,16,32,.72);border:1px solid rgba(255,255,255,.25);border-radius:999px;padding:6px 12px;text-decoration:none}@media(max-width:720px){#tgvmHome{left:8px;top:auto;bottom:8px}}</style>\n<script>addEventListener("DOMContentLoaded",function(){var a=document.createElement("a");a.id="tgvmHome";a.href="https://elijeditsz-ctrl.github.io/jean.github.io/";a.target="_blank";a.rel="noopener";a.textContent="⌂ TGVM Studio";a.title="Toutes les éditions, le jeu en ligne et Forge";document.body.appendChild(a)})</script>\n'
i=s.index('<style>');s=s[:i]+lien+s[i:]
assert 'CREA-' not in s or 'CREA-B' not in s
open('final/index.html','w',encoding='utf-8').write(s);print(len(s.encode()),'octets');print(tete[-300:])
