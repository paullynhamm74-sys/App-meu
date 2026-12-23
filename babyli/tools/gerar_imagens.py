# Gera as fotos por IA do BabyLi com a API de imagens da OpenAI e atualiza babyli/imagens.js.
# Uso: python3 babyli/tools/gerar_imagens.py [guias|receitas|tudo] [--limite N] [--qualidade low|medium|high]
# A chave vai no cabeçalho Authorization. Na nuvem do Claude Code o proxy injeta a chave salva;
# fora dela, defina OPENAI_API_KEY.
import base64, io, json, os, subprocess, sys, time, urllib.request, urllib.error
from concurrent.futures import ThreadPoolExecutor
from PIL import Image

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.abspath(os.path.join(AQUI, ".."))
PASTA = os.path.join(RAIZ, "img")
os.makedirs(PASTA, exist_ok=True)
CHAVE = os.environ.get("OPENAI_API_KEY", "proxy-injected")
MODELO = os.environ.get("BABYLI_MODELO_IMAGEM", "gpt-image-1")

ESTILO = ("Fotografia realista e acolhedora, luz natural suave, cores claras, estilo editorial de revista de maternidade brasileira. "
          "Sem texto, letras, logotipos ou marcas d'água na imagem.")

GUIAS = {
    "alerta": "Mãe brasileira atenta segurando o bebê de 8 meses no colo e olhando o termômetro digital, em casa, expressão calma e cuidadosa.",
    "febre": "Termômetro digital infantil, copinho de água e toalhinha sobre uma cômoda clara, ao lado de um bebê dormindo tranquilo em pijama leve ao fundo, desfocado.",
    "engasgo": "Instrutora de primeiros socorros demonstrando a manobra de desengasgo em um manequim de treinamento de bebê, deitado de bruços sobre o antebraço, numa sala de curso.",
    "dentes": "Escova de dente infantil de cerdas macias com um grão de arroz de creme dental, ao lado de um bebê sorrindo mostrando os dois primeiros dentinhos.",
    "testes": "Pés de um recém-nascido sendo segurados com carinho por uma enfermeira de luvas, em maternidade iluminada, foco nos pezinhos.",
    "diarreia": "Mãe oferecendo soro de reidratação oral em um copinho para uma criança de 1 ano sentada no colo, em cozinha clara.",
    "resfriado": "Frasco de soro fisiológico e aspirador nasal infantil ao lado de um bebê de 1 ano descansando no colo do pai, enrolado em manta.",
    "alergia": "Pratinho infantil com pequenas porções de ovo cozido, pasta de amendoim espalhada fina no pão e iogurte, sobre mesa clara, apresentados um de cada vez.",
    "mae": "Mãe jovem brasileira descansando no sofá com o bebê dormindo no peito, recebendo uma xícara de chá do parceiro, ambiente acolhedor.",
    "sono": "Bebê de 4 meses dormindo de barriga para cima em berço vazio com colchão firme e lençol de elástico, sem travesseiro, protetor ou bichinhos, quarto em penumbra.",
    "amamentacao": "Mãe amamentando o bebê recém-nascido com pega correta, sentada numa poltrona com almofada de apoio, luz da janela.",
    "banho": "Bebê de 3 meses sorrindo numa banheira infantil com água morna e pouca espuma, com a mão do adulto apoiando a cabeça; toalha com capuz ao lado.",
    "umbigo": "Cotonete, frasco de álcool 70% e fralda dobrada abaixo do umbigo de um recém-nascido, foco nas mãos da mãe fazendo o cuidado.",
    "fraldas": "Trocador organizado com fraldas, algodão, bacia de água morna e pomada de óxido de zinco, mãos da mãe trocando a fralda do bebê.",
    "colica": "Pai segurando o bebê de 2 meses de bruços no antebraço, na posição de alívio de cólica, balançando suavemente na sala.",
    "casa": "Sala segura para crianças: protetor de tomada, portãozinho de escada, produtos de limpeza no alto, criança de 1 ano brincando no tapete.",
    "carro": "Bebê conforto instalado no banco de trás do carro, virado de costas para o movimento, com o bebê preso corretamente pelos cintos.",
    "sol": "Criança de 2 anos com chapéu de abas largas e camiseta, brincando na sombra de um guarda-sol na praia, mãe passando protetor solar infantil.",
    "telas": "Criança de 3 anos e a mãe lendo um livro ilustrado juntas no tapete, com o celular virado para baixo na mesa ao fundo.",
    "brincar": "Bebê de 5 meses de bruços num tapete de atividades colorido, levantando a cabeça para ver a mãe deitada à frente dele.",
    "desfralde": "Penico infantil colorido no banheiro com um banquinho para os pés e um livrinho infantil, criança de 2 anos de roupa ao lado.",
    "higiene": "Tesourinha de ponta redonda, soro fisiológico e toalha macia sobre uma cômoda, mãe cortando as unhas do bebê que dorme.",
}

def tarefas_receitas():
    js = r"""
const fs=require('fs'); const s=fs.readFileSync(process.argv[1]+'/index.html','utf8');
const a=s.indexOf('var RECEITAS = ['), b=s.indexOf('// [nome, grupo'); eval(s.slice(a,b).replace('var RECEITAS','global.RECEITAS'));
eval(fs.readFileSync(process.argv[1]+'/receitas.js','utf8').replace('var LIVRO','global.LIVRO'));
const norm=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
RECEITAS.forEach((r,i)=>r.id='r'+i); LIVRO.forEach(r=>r.id='L-'+norm(r.n).replace(/[^a-z0-9]+/g,'-'));
console.log(JSON.stringify(RECEITAS.concat(LIVRO).map(r=>({id:r.id,n:r.n,f:r.f,t:r.t,i:r.i}))));
"""
    out = subprocess.run(["node", "-e", js, RAIZ], capture_output=True, text=True, check=True).stdout
    return json.loads(out)

TEXTURA = {6: "amassado com garfo, bem macio", 7: "amassado com pequenos pedacinhos", 8: "amassado grosso e palitos macios do tamanho de um dedo",
           9: "picadinho em cubinhos pequenos e macios", 10: "picadinho com alguns pedaços maiores para pegar com a mão", 11: "em pedaços macios"}
VASO = {"almoco": "pratinho infantil de bambu com divisórias", "cafe": "tigelinha infantil", "lanche": "pratinho infantil", "fruta": "tigelinha infantil",
        "bebida": "copo infantil transparente", "sobremesa": "potinho infantil"}

def prompt_receita(r):
    f = r["f"]
    tex = TEXTURA.get(f, "comida da família cortada em pedaços pequenos")
    return ("Foto de comida vista de cima, para um bebê de %d meses: %s. Ingredientes: %s. Textura: %s, cada alimento separado no prato, "
            "sem sal e sem açúcar. Servido em %s sobre mesa de madeira clara, com uma colher infantil de silicone ao lado. "
            "Comida caseira brasileira, apetitosa e real. Sem pessoas e sem mãos. %s") % (f, r["n"], ", ".join(r["i"][:6]), tex, VASO.get(r["t"], "pratinho infantil"), ESTILO)

def gerar(chave_arquivo, prompt, tamanho, qualidade):
    destino = os.path.join(PASTA, chave_arquivo + ".webp")
    if os.path.exists(destino):
        return "já existe"
    corpo = json.dumps({"model": MODELO, "prompt": prompt, "size": tamanho, "quality": qualidade, "n": 1}).encode()
    for tentativa in range(4):
        req = urllib.request.Request("https://api.openai.com/v1/images/generations", data=corpo,
                                     headers={"Authorization": "Bearer " + CHAVE, "Content-Type": "application/json"})
        try:
            with urllib.request.urlopen(req, timeout=240) as resp:
                dados = json.loads(resp.read())
            item = dados["data"][0]
            raw = base64.b64decode(item["b64_json"]) if item.get("b64_json") else urllib.request.urlopen(item["url"]).read()
            im = Image.open(io.BytesIO(raw)).convert("RGB")
            im.thumbnail((720, 720))
            im.save(destino, "WEBP", quality=74, method=6)
            return "ok"
        except urllib.error.HTTPError as e:
            msg = e.read().decode(errors="replace")[:300]
            if e.code in (429, 500, 502, 503) and tentativa < 3:
                time.sleep(8 * (tentativa + 1)); continue
            return "erro %d: %s" % (e.code, msg)
        except Exception as e:
            if tentativa < 3: time.sleep(5); continue
            return "erro: %s" % e
    return "erro"

def atualizar_manifesto():
    mapa = {}
    for nome in sorted(os.listdir(PASTA)):
        if nome.endswith(".webp"):
            mapa[nome[:-5]] = "img/" + nome
    with open(os.path.join(RAIZ, "imagens.js"), "w") as fh:
        fh.write("// Fotos geradas por IA (OpenAI). Gerado por tools/gerar_imagens.py\nvar IMAGENS = " + json.dumps(mapa, ensure_ascii=False, indent=0) + ";\n")
    return len(mapa)

def main():
    alvo = sys.argv[1] if len(sys.argv) > 1 else "tudo"
    limite = int(sys.argv[sys.argv.index("--limite") + 1]) if "--limite" in sys.argv else None
    qual = sys.argv[sys.argv.index("--qualidade") + 1] if "--qualidade" in sys.argv else "medium"
    jobs = []
    if alvo in ("guias", "tudo"):
        for k, p in GUIAS.items():
            jobs.append(("guia-" + k, p + " " + ESTILO, "1536x1024"))
    if alvo in ("receitas", "tudo"):
        for r in tarefas_receitas():
            if r["f"] < 12:  # receitas de papinha (6 a 11 meses)
                jobs.append(("r-" + r["id"], prompt_receita(r), "1024x1024"))
    if limite: jobs = jobs[:limite]
    print("imagens a gerar:", len(jobs), "modelo:", MODELO, "qualidade:", qual, flush=True)
    feitos = erros = 0
    with ThreadPoolExecutor(max_workers=4) as ex:
        for (k, _, _), res in zip(jobs, ex.map(lambda j: gerar(j[0], j[1], j[2], qual), jobs)):
            if res.startswith("erro"):
                erros += 1; print(k, res, flush=True)
                if "401" in res or "invalid_api_key" in res: break
            else:
                feitos += 1
                if feitos % 20 == 0: print("…", feitos, "prontas", flush=True)
    print("prontas:", feitos, "erros:", erros, "no manifesto:", atualizar_manifesto())

if __name__ == "__main__":
    main()
