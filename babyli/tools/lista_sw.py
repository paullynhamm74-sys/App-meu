# Atualiza no sw.js a lista das fotos dos brinquedos que ficam guardadas para usar sem internet.
import os, re
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
fotos = ['"./img/brinq/%s"' % f for f in sorted(os.listdir(os.path.join(R, "img", "brinq"))) if f.endswith(".webp")]
p = os.path.join(R, "sw.js"); s = open(p).read()
s = re.sub(r'var FOTOS = \[.*?\];', 'var FOTOS = [' + ", ".join(fotos) + '];', s, flags=re.S)
open(p, "w").write(s); print(len(fotos))
