# Monta a prévia de arquivo único do BabyLi (para o link do Claude): junta os scripts e tira o que é só do site instalado.
# Uso: python3 babyli/tools/montar_previa.py <arquivo de saída>
import base64, os, re, sys
AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.abspath(os.path.join(AQUI, ".."))
s = open(os.path.join(RAIZ, "index.html")).read()
app = s[s.index("<!--APP-START-->") + len("<!--APP-START-->"):s.index("<!--APP-END-->")]
scripts = ""
for nome in re.findall(r'<script src="([a-z]+\.js)"></script>', s[:s.index("<!--APP-START-->")]):
    corpo = open(os.path.join(RAIZ, nome)).read()
    if nome == "imagens.js" and '"' in corpo.split("=", 1)[1]:
        corpo = "var IMAGENS = {};\n"  # a prévia não carrega as fotos (ficam no site)
    if nome == "abertura.js":  # na prévia, as fotos da abertura vão dentro da página
        def dado(k, arq, tipo):
            return '%s:"data:%s;base64,%s"' % (k, tipo, base64.b64encode(open(os.path.join(RAIZ, arq), "rb").read()).decode())
        midia = [dado(k, "img/abertura-%s.webp" % k, "image/webp") for k in ("engatinha", "sentada", "riso")] + [dado(k, "som/%s.mp3" % k, "audio/mpeg") for k in ("risada", "magia") if os.path.exists(os.path.join(RAIZ, "som", k + ".mp3"))]
        corpo = "window.ABERTURA_MIDIA={" + ",".join(midia) + "};\n" + corpo
    if nome == "brinqfotos.js":  # na prévia, as fotos dos brinquedos também vão dentro da página
        pasta = os.path.join(RAIZ, "img", "brinq")
        fotos = ['"%s":"data:image/webp;base64,%s"' % (f[:-5], base64.b64encode(open(os.path.join(pasta, f), "rb").read()).decode()) for f in sorted(os.listdir(pasta)) if f.endswith(".webp")]
        corpo += "\nwindow.BRINQ_FOTOS={" + ",".join(fotos) + "};\n"
    scripts += "<script>\n" + corpo + "\n</script>\n"
corte = app.index("</style>") + len("</style>")
cabeca, corpo = app[:corte], app[corte:]
busca = ('<meta name="claude:search" content="App do bebê da gravidez aos 8 anos: receitas de papinha por fase, cardápio da semana, '
         'o que pode ou não comer, guia de saúde e cuidados, vacinas, crescimento e álbum de fotos mês a mês. Telas de celular em tons de lilás e branco.">')
cabeca = cabeca.replace("</title>", "</title>\n" + busca, 1)
doc = ('<!DOCTYPE html>\n<html lang="pt-BR">\n<head>\n<meta charset="utf-8">\n'
       '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
       + cabeca + "\n</head>\n<body>\n" + scripts + corpo + "\n</body>\n</html>\n")
open(sys.argv[1], "w").write(doc)
print(len(doc))
