# Junta as receitas de tools/receitas_5a8.txt em babyli/receitas.js, sem mexer nas que já existem.
# Confere: 50 receitas por fase (4 a 5, 5 a 6, 6 a 7 e 7 a 8 anos), nomes sem repetir, campos completos e regras de segurança.
import json, os, re
A = os.path.dirname(os.path.abspath(__file__)); D = os.path.join(A, "..", "receitas.js")
txt = open(D).read(); cab, corpo = txt.split("var LIVRO = [\n", 1); atuais = [json.loads(l.rstrip(",")) for l in corpo.split("\n];")[0].split("\n") if l.strip()]
novas = []
for n, l in enumerate(open(os.path.join(A, "receitas_5a8.txt")), 1):
    if l.startswith("#") or not l.strip(): continue
    c = [x.strip() for x in l.strip().split(";")]; assert len(c) == 8, (n, len(c), c[:3])
    lista = lambda x: [y.strip() for y in re.split(r"(?<!\d)/|/(?!\d)", x) if y.strip()]
    novas.append(dict(n=c[2], f=int(c[0]), t=c[1], tp=c[3], r=c[4], i=lista(c[5]), p=lista(c[6]), d=c[7]))
nomes = {r["n"].lower() for r in novas}; atuais = [r for r in atuais if r["n"].lower() not in nomes]
EX = json.load(open(os.path.join(A, "existentes.json"))); ALVO = dict(almoco=20, cafe=7, lanche=9, fruta=2, bebida=6, sobremesa=6)
base = {r["n"].lower() for r in EX}; assert len(nomes) == len(novas) and not nomes & base, nomes & base
fase = lambda f: [x for x in (6, 7, 8, 9, 10, 11, 12, 24, 36, 48, 60, 72, 84) if f >= x][-1]; cont = {}
for r in EX + atuais + novas: cont.setdefault(fase(r["f"]), {}).setdefault(r["t"], 0); cont[fase(r["f"])][r["t"]] += 1
for f, c in cont.items(): assert sum(c.values()) == 50, (f, c)
for f in (48, 60, 72, 84): assert cont[f] == ALVO, (f, cont[f])
for r in novas:
    t = " ".join(r["i"] + r["p"]).lower(); assert r["i"] and r["p"] and r["d"], r["n"]
    for proibido in ("refrigerante", "salsicha", "caldo em cubo", "tempero pronto", "leite condensado", "achocolatado", "presunto cozido", "peixe cru"): assert proibido not in t, (r["n"], proibido)
    if r["f"] < 60: assert "castanha" not in t and "amendoim" not in t, r["n"]
open(D, "w").write(cab + "var LIVRO = [\n" + ",\n".join(json.dumps(r, ensure_ascii=False) for r in atuais + novas) + "\n];\n"); print(len(atuais), "+", len(novas), "=", len(EX) + len(atuais) + len(novas), {f: sum(c.values()) for f, c in cont.items()})
