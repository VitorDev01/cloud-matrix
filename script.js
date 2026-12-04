/* =========================
   CHAVE DE ACESSO
========================= */

const ACCESS_PASSWORD = "0101$";

document.body.classList.add("locked");

function unlockPage() {
    const input = document.getElementById("accessKey");
    const error = document.getElementById("errorText");

    if (input.value === ACCESS_PASSWORD) {
        const lock = document.getElementById("lockScreen");

        lock.style.transition = "opacity 0.5s ease, transform 0.5s ease";
        lock.style.opacity = "0";
        lock.style.transform = "scale(1.02)";

        setTimeout(() => {
            lock.style.display = "none";
            document.body.classList.remove("locked");
        }, 500);

    } else {
        error.innerText = "[ CHAVE INVÁLIDA ]";
        input.style.borderColor = "#ff3333";
        input.style.boxShadow = "0 0 12px rgba(255, 50, 50, 0.5)";

        setTimeout(() => {
            input.style.borderColor = "";
            input.style.boxShadow = "";
        }, 1200);
    }
}

/* ENTER libera */
document.addEventListener("keydown", function(e) {
    if (e.key === "Enter") {
        const lock = document.getElementById("lockScreen");
        if (lock && lock.style.display !== "none") {
            unlockPage();
        }
    }
});

/* =========================
   CHUVA MATRIX
========================= */
function randomText() {
    const text = "日2ﾊ3ﾐ4ﾋｳ5ﾅﾓｻﾜｵﾘ6ｱﾎﾃ7ﾏｹﾒｴｷﾑ8ﾕﾗｾﾈｽ9ﾀﾇﾍﾘ01";
    return text[Math.floor(Math.random() * text.length)];
}

function rain() {
    const cloud = document.querySelector('.cloud');
    if (!cloud) return;

    const e = document.createElement('div');
    const left = Math.floor(Math.random() * 315);
    const size = Math.random() * 1.5;
    const height = Math.random() * 50;
    const duration = Math.random() * 1;

    e.classList.add('text');
    cloud.appendChild(e);

    e.innerText = randomText();
    e.style.left = left + 'px';
    e.style.fontSize = 0.7 + size + 'em';
    e.style.height = 0.5 + height + 'px';
    e.style.animationDuration = 1 + duration + 's';

    setTimeout(() => {
        if (e.parentNode) e.parentNode.removeChild(e);
    }, 2000);
}

setInterval(rain, 25);

/* =========================
   SCROLL TEXT
========================= */
window.addEventListener("load", function() {
    const text = document.getElementById("scrollText");
    if (!text) return;

    let pos = 0;

    function animateScroll() {
        pos -= 1.0;
        if (Math.abs(pos) >= text.scrollWidth / 2) {
            pos = 0;
        }
        text.style.transform = `translateX(${pos}px)`;
        requestAnimationFrame(animateScroll);
    }

    animateScroll();
});

/* =========================
   TEXTO DO SCANNER
========================= */
const texts = [
  "[ 𝛂 עין אלוהים Ω ]",
  "[ 𝛂 Lord Eye Ω ]",
  "[ 𝛂 Olho de Deus Ω ]",
  "[ 𝛂 神の目 Ω ]",
  "[ 𝛂 Глаз Бога Ω ]",
  "[ 𝛂 Occhio di Dio Ω ]"
];

let index = 0;
const element = document.querySelector(".scan-text");

if (element) {
    setInterval(() => {
        index = (index + 1) % texts.length;
        element.textContent = texts[index];
    }, 3000);
}

/* =========================
   OLHO SEGUE O MOUSE
========================= */
const iris = document.querySelector(".iris");

if (iris) {
    document.addEventListener("mousemove", (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 40;
        const y = (e.clientY / window.innerHeight - 0.5) * 40;
        iris.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px)`;
    });
}

/* =========================
   SCANNER RJ
========================= */
function scanRJ() {
    const res = document.getElementById("resultadoRJ");
    if (!res) return;

    if (res.style.display === "block") {
        res.style.display = "none";
        return;
    }

    res.style.display = "block";
    res.classList.add("scanning");

    let progresso = 0;

    const anim = setInterval(() => {
        progresso++;
        res.innerHTML = `Leia Com Atenção... ${progresso}%`;

        if (progresso >= 100) {
            clearInterval(anim);
            res.classList.remove("scanning");

            res.innerHTML = `
            <p>➢ Em dezembro de 2020, uma grave falha de segurança no Ministério da Saúde expôs dados pessoais de aproximadamente 243 milhões de brasileiros (vivos e falecidos) 
            <a href="https://g1.globo.com/economia/tecnologia/noticia/2020/12/02/nova-falha-do-ministerio-da-saude-expoe-dados-de-243-milhoes-de-brasileiros-na-internet-diz-jornal.ghtml"
            style="color:#00ffcc; text-decoration: underline; text-decoration-color:#00ffcc; text-underline-offset:4px; font-weight:bold;" target="_blank">
            fonte: G1 Globo 
            </a>. E <a href="https://cryptoid.com.br/criptografia-identificacao-digital-id-biometria/essse-sera-mesmo-o-maior-vazamentos-de-dados-pessoais-do-brasil/"
            style="color:#00ffcc; text-decoration: underline; text-decoration-color:#00ffcc; text-underline-offset:4px; font-weight:bold;" target="_blank"> Thiago Bordini</a>
            </p>
            
            <p>O vazamento ocorreu no sistema e-SUS Notifica e deixou expostos por vários meses informações como:</p>

            <p style="color:#ff4d4d; font-style: italic; border-left: 3px solid #ff1a1a; padding-left: 10px; margin-top: 10px; text-shadow: 0 0 5px #ff1a1a;">
            Nome completo<br>
            CPF<br>
            Endereço<br>
            Telefone<br>
            Dados de cadastro no SUS e em planos de saúde</p>
            
            <p>Mesmo sendo um vazamento antigo (2020), esses dados ainda circulam em fóruns, grupos de Telegram, marketplaces da deep web e são usados até hoje para golpes de engenharia social, phishing, tentativas de roubo de conta, empréstimos fraudulentos e chantagem.</p>

            <p style="color:#ff4d4d; font-style: italic; border-left: 3px solid #ff1a1a; padding-left: 10px; margin-top: 10px; text-shadow: 0 0 5px #ff1a1a;">
            Como seus dados básicos (nome + CPF + telefone + endereço) provavelmente já vazaram, o mais importante é fortalecer todas as suas contas para dificultar que golpistas usem essas informações contra você.</p>
            
            <p>Mude suas senhas de gmail e se possível de outras contas, mude telefone, evite expor seu nome completo, cuidado com quem você compartilha seu novo número, e sempre verifique a veracidade de sites antes de passar dados sensíveis.
            Você pode usar as ferramentas desta página para procurar informações suas que estão abertas na internet. - (@vitordev01)</p>
            `;
        }
    }, 18);
}

/* =========================
   FUNÇÕES DE BUSCA
========================= */

function buscarOffender() {
    const query = document.getElementById("userOffender")?.value.trim();
    if (!query) return alert("Digite um nome ou cidade!");

    const encoded = encodeURIComponent(query);
    window.open(`https://www.nsopw.gov/search?query=${encoded}`, "_blank");
    window.open(`https://www.google.com/search?q=${encoded}+sex+offender+site:.gov`, "_blank");
}

function buscarOffenderAvancado() {
    const nome = document.getElementById("userOffender")?.value.trim();
    if (!nome) return;

    const dork = `"${nome}" ("sex offender" OR "registered offender" OR "Megan's Law")`;
    window.open("https://www.google.com/search?q=" + encodeURIComponent(dork), "_blank");
}

function buscarCrimeBR() {
    const nome = document.getElementById("userCrimeBR")?.value.trim();
    if (!nome) return alert("Digite um nome!");

    const query = `"${nome}" (preso por pedofilia OR abuso sexual de menores OR estupro de vulnerável OR aliciador de menores)`;
    window.open(`https://www.google.com/search?q=${encodeURIComponent(query)}`, "_blank");
}

function buscarWhats() {
    let numero = document.getElementById("userWhats")?.value.trim();
    if (!numero) return;

    numero = numero.replace(/\D/g, "");
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    if (isMobile) {
        window.location.href = `https://api.whatsapp.com/send?phone=${numero}`;
    } else {
        alert("Essa função é melhor usada no celular 📱");
    }
}

function abrirEmail() {
    const email = document.getElementById("userEmail")?.value.trim();
    if (!email) return;
    window.location.href = `mailto:${email}`;
}

function buscarTmeIntext() {
    const texto = document.getElementById("tmeIntext")?.value.trim();
    if (!texto) return alert("Digite uma palavra ou nome!");
    window.open(`https://www.google.com/search?q=t.me+intext:${encodeURIComponent(texto)}`, "_blank");
}

function buscarAvancado() {
    const nome = document.getElementById("userDork")?.value.trim();
    if (!nome) return alert("Digite o nome completo!");
    window.open(`https://www.google.com/search?q=%22${encodeURIComponent(nome)}%22`, "_blank");
}

function buscarPinterest() {
    const user = document.getElementById("userPinterest")?.value.trim();
    if (!user) return;
    window.open(`https://www.pinterest.com/${user}/`, "_blank");
}

document.getElementById("userPinterest")?.addEventListener("keypress", function(e) {
    if (e.key === "Enter") buscarPinterest();
});

/* =========================
   THREADS / INSTAGRAM
========================= */
const input = document.getElementById("usernameInput");
const btn = document.getElementById("enterBtn");

function abrirPerfil() {
    const username = input?.value.trim();
    if (username) {
        window.open("https://threads.net/@" + username, "_blank");
    } else {
        alert("Digite um usuário válido.");
    }
}

input?.addEventListener("keypress", (e) => {
    if (e.key === "Enter") abrirPerfil();
});
btn?.addEventListener("click", abrirPerfil);

/* =========================
   VIEWERS INSTAGRAM
========================= */
['picnob', 'imginn', 'dumpor', 'inflact'].forEach(tipo => {
    document.getElementById(tipo + 'Btn')?.addEventListener('click', () => abrirViewer(tipo));
    document.getElementById(tipo + 'Input')?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') abrirViewer(tipo);
    });
});

function abrirViewer(tipo) {
    let username = document.getElementById(tipo + 'Input')?.value.trim();
    if (!username) return alert('Digite um usuário do Instagram!');

    username = username.replace('@', '').trim();

    const urls = {
        picnob: `https://www.picnob.com/profile/${username}/`,
        imginn: `https://imginn.com/${username}/`,
        dumpor: `https://dumpor.io/v/${username}`,
        inflact: `https://inflact.com/instagram-viewer/profile/?username=${username}`
    };

    if (urls[tipo]) window.open(urls[tipo], '_blank');
}

/* =========================
   TAGGING / ARCHIVE / PROCESSOS
========================= */
function buscarTagging() {
    const username = document.getElementById("searchInput")?.value.trim();
    if (!username) return alert("Digite um usuário válido.");
    window.open("https://www.google.com/search?q=" + encodeURIComponent(username + " instagram + tagging"), "_blank");
}

document.getElementById("searchInput")?.addEventListener("keypress", (e) => {
    if (e.key === "Enter") buscarTagging();
});
document.getElementById("searchBtn")?.addEventListener("click", buscarTagging);

function buscarArchive() {
    const username = document.getElementById("archiveInput")?.value.trim();
    if (!username) return alert("Digite um usuário válido.");
    window.open("https://web.archive.org/web/*/https://twitter.com/" + username + "/status/*", "_blank");
}

document.getElementById("archiveInput")?.addEventListener("keypress", (e) => {
    if (e.key === "Enter") buscarArchive();
});
document.getElementById("archiveBtn")?.addEventListener("click", buscarArchive);

function buscarProcessos() {
    const nome = document.getElementById("userProcesso")?.value.trim();
    if (!nome) return;
    const q = encodeURIComponent(nome);
    window.open(`https://www.jusbrasil.com.br/busca?q=${q}`, "_blank");
    window.open(`https://www.escavador.com/busca?q=${q}`, "_blank");
}

function buscarMacon() {
    const nome = document.getElementById("userMacon")?.value.trim();
    if (!nome) return;
    const dork = `"${nome}" (maçonaria OR maçom OR "loja maçônica" OR freemason OR freemasonry OR "masonic lodge")`;
    window.open("https://www.google.com/search?q=" + encodeURIComponent(dork), "_blank");
}

document.getElementById("userMacon")?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") buscarMacon();
});

function buscar() {
    const user = document.getElementById("userInput")?.value.trim();
    if (!user) return alert("Digite um usuário");
    window.open("https://www.google.com/search?q=" + encodeURIComponent(`${user} liked by instagram`), "_blank");
}

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("userInput")?.addEventListener("keypress", (e) => {
        if (e.key === "Enter") buscar();
    });
});

function buscarSpotify() {
    const user = document.getElementById("userSpotify")?.value.trim().replace("@", "");
    if (!user) return;
    window.open(`https://open.spotify.com/user/${user}`, "_blank");
}

function buscarMulti() {
    const username = document.getElementById("userMulti")?.value.trim();
    if (!username) return;

    const sites = [
        "https://reddit.com/user/",
        "https://tiktok.com/@",
        "https://www.youtube.com/@",
        "https://snapchat.com/add/"
    ];

    sites.forEach(site => window.open(site + username, "_blank"));
}

function buscarEmail() {
    const username = document.getElementById("userEmailEnum")?.value.trim();
    if (!username) return;

    ["gmail.com", "outlook.com", "yahoo.com"].forEach(d => {
        window.open(`https://www.google.com/search?q="${username}@${d}"`, "_blank");
    });
}

function buscarNumero() {
    let numero = document.getElementById("userNumber")?.value.trim();
    if (!numero) return;
    numero = numero.replace(/\D/g, "");
    window.open("https://www.google.com/search?q=" + encodeURIComponent(`"${numero}"`), "_blank");
}

function buscarBadoo() {
    const username = document.getElementById("userBadoo")?.value.trim();
    if (!username) return alert("Digite um username do Badoo!");
    window.open(`https://www.google.com/search?q=%22${encodeURIComponent(username)}%22+site:badoo.com`, "_blank");
}

function buscarHornet() {
    const username = document.getElementById("userHornet")?.value.trim();
    if (!username) return alert("Digite um username do Hornet!");
    window.open(`https://www.google.com/search?q=%22${encodeURIComponent(username)}%22+site:hornet.com`, "_blank");
}

/* =========================
   CONTADORES +18
========================= */
let contadorGarotosLocal = 0;
let contadorGarotasLocal = 0;
let contadorFatalGarotos = 0;
let contadorFatalGarotas = 0;

function buscarGarotosComLocal() {
    contadorGarotosLocal++;
    if (contadorGarotosLocal < 4) return;

    const nome = document.getElementById("garotosComLocal")?.value.trim();
    if (!nome) {
        alert("Digite um nome!");
        contadorGarotosLocal = 0;
        return;
    }
    window.open(`https://www.google.com/search?q=${encodeURIComponent(nome)}+garotocomlocal`, "_blank");
    contadorGarotosLocal = 0;
}

function buscarGarotasComLocal() {
    contadorGarotasLocal++;
    if (contadorGarotasLocal < 4) return;

    const nome = document.getElementById("garotasComLocal")?.value.trim();
    if (!nome) {
        alert("Digite um nome!");
        contadorGarotasLocal = 0;
        return;
    }
    window.open(`https://www.google.com/search?q=${encodeURIComponent(nome)}+garotacomlocal`, "_blank");
    contadorGarotasLocal = 0;
}

function buscarFatalmodelGarotos() {
    contadorFatalGarotos++;
    if (contadorFatalGarotos < 4) return;

    const nome = document.getElementById("fatalmodelGarotos")?.value.trim();
    if (!nome) {
        alert("Digite um nome!");
        contadorFatalGarotos = 0;
        return;
    }
    window.open(`https://www.google.com/search?q=${encodeURIComponent(nome)}+fatalmodel`, "_blank");
    contadorFatalGarotos = 0;
}

function buscarFatalmodelGarotas() {
    contadorFatalGarotas++;
    if (contadorFatalGarotas < 4) return;

    const nome = document.getElementById("fatalmodelGarotas")?.value.trim();
    if (!nome) {
        alert("Digite um nome!");
        contadorFatalGarotas = 0;
        return;
    }
    window.open(`https://www.google.com/search?q=${encodeURIComponent(nome)}+fatalmodel`, "_blank");
    contadorFatalGarotas = 0;
}

/* =========================
   FACEBOOK
========================= */
function abrirSeguindoFacebook() {
    const input = document.getElementById('fbLinkInput')?.value.trim();
    if (!input) return alert("❌ Cole um link do Facebook!");

    const userId = extrairFacebookID(input);
    if (!userId) return alert("❌ Não consegui identificar o ID do perfil.\nTente colar um link completo.");

    window.open(`https://www.facebook.com/profile.php?id=${userId}&sk=following&ref=external`, '_blank');
}

function extrairFacebookID(url) {
    url = url.trim();
    let match = url.match(/profile\.php\?id=(\d+)/i);
    if (match) return match[1];

    match = url.match(/facebook\.com\/([a-zA-Z0-9._-]+)/i);
    if (match) {
        const possible = match[1];
        if (/^\d+$/.test(possible)) return possible;
    }

    if (/^\d{8,}$/.test(url)) return url;
    return null;
}

function buscarFacebook() {
    const nome = document.getElementById("userFacebook")?.value.trim();
    if (!nome) return alert("Digite um nome");
    window.open("https://www.facebook.com/search/people/?q=" + encodeURIComponent(nome), "_blank");
}

/* =========================
   CHECKERS +18
========================= */
function checkXVideos() {
    const email = document.getElementById('userXVideos')?.value.trim();
    if (!email || !email.includes('@')) return alert("Digite um email válido!");
    window.open(`https://www.xvideos.com/account/checkemail?email=${encodeURIComponent(email)}`, '_blank');
}

function checkXNXX() {
    const email = document.getElementById('userXNXX')?.value.trim();
    if (!email) return alert("❌ Digite um email!");
    window.open(`https://www.xnxx.com/account/checkemail?email=${encodeURIComponent(email)}`, '_blank');
}

function checkOnlyFans() {
    const user = document.getElementById("userOnlyFans")?.value.trim();
    if (!user) return alert("Digite um username");
    window.open(`https://onlyfans.com/${user}`, '_blank');
}

function checkXHamster() {
    const user = document.getElementById("userXHamster")?.value.trim();
    if (!user) return alert("Digite um username");
    window.open(`https://xhamster.com/users/${user}`, '_blank');
}

function checkPornhub() {
    const user = document.getElementById("userPornhub")?.value.trim();
    if (!user) return alert("Digite um username");
    window.open(`https://www.pornhub.com/model/${user}`, '_blank');
}

function abrirFatalModel() {
    const texto = document.getElementById('userFatalModel')?.value.trim().toLowerCase();
    if (texto.includes("fatalmodel") || texto.includes("fatal")) {
        window.open("https://fatalmodel.com/app/consumer/register/", '_blank');
    } else {
        alert("comando errado!");
    }
}

function abrirGarotoComLocal() {
    const texto = document.getElementById('userGarotoLocal')?.value.trim().toLowerCase();
    if (texto.includes("garotocomlocal") || texto.includes("garoto") || texto.includes("gcl")) {
        window.open("https://garotocomlocal.com.br/wp-login.php?action=lostpassword", '_blank');
    } else {
        alert("comando errado!");
    }
}

/* =========================
   OSINT SIMBÓLICO (mantido)
========================= */
function rodar() {
    const input = document.getElementById("dataNascimento");
    const res = document.getElementById("resultado");
    if (!input || !res) return;

    const val = input.value;
    if (!val) {
        res.innerHTML = "⚠ Selecione uma data";
        return;
    }

    res.style.display = "block";
    let progresso = 0;

    const anim = setInterval(() => {
        progresso++;
        res.innerHTML = `Escaneando dados... ${progresso}%`;

        if (progresso >= 100) {
            clearInterval(anim);

            const partes = val.split("-");
            const nascimento = new Date(partes[0], partes[1] - 1, partes[2]);
            if (isNaN(nascimento)) {
                res.innerHTML = "Data inválida";
                return;
            }

            const hoje = new Date();
            let anos = hoje.getFullYear() - nascimento.getFullYear();
            let meses = hoje.getMonth() - nascimento.getMonth();

            if (meses < 0 || (meses === 0 && hoje.getDate() < nascimento.getDate())) {
                anos--;
                meses += 12;
            }
            if (hoje.getDate() < nascimento.getDate()) {
                meses--;
                if (meses < 0) {
                    anos--;
                    meses = 11;
                }
            }

            let prox = new Date(hoje.getFullYear(), nascimento.getMonth(), nascimento.getDate());
            if (prox < hoje) prox.setFullYear(hoje.getFullYear() + 1);
            const diff = prox - hoje;
            const diasTotal = Math.floor(diff / (1000 * 60 * 60 * 24));
            const mesesRest = Math.floor(diasTotal / 30);
            const diasRest = diasTotal % 30;

            const d = nascimento.getDate();
            const m = nascimento.getMonth() + 1;

            function signo(d, m) {
                if ((m == 3 && d >= 21) || (m == 4 && d <= 19)) return "Áries - Impulsivo";
                if ((m == 4 && d >= 20) || (m == 5 && d <= 20)) return "Touro - Estável";
                if ((m == 5 && d >= 21) || (m == 6 && d <= 20)) return "Gêmeos - Comunicativo";
                if ((m == 6 && d >= 21) || (m == 7 && d <= 22)) return "Câncer - Sentimental";
                if ((m == 7 && d >= 23) || (m == 8 && d <= 22)) return "Leão - Aparente";
                if ((m == 8 && d >= 23) || (m == 9 && d <= 22)) return "Virgem - Analítico";
                if ((m == 9 && d >= 23) || (m == 10 && d <= 22)) return "Libra - Indeciso";
                if ((m == 10 && d >= 23) || (m == 11 && d <= 21)) return "Escorpião - Profundo";
                if ((m == 11 && d >= 22) || (m == 12 && d <= 21)) return "Sagitário - Viajante";
                if ((m == 12 && d >= 22) || (m == 1 && d <= 19)) return "Capricórnio - Materialista";
                if ((m == 1 && d >= 20) || (m == 2 && d <= 18)) return "Aquário - Racional";
                return "Peixes - Espiritual";
            }

            function planeta(d, m) {
                if ((m == 3 && d >= 21) || (m == 4 && d <= 19)) return "Marte - Violência";
                if ((m == 4 && d >= 20) || (m == 5 && d <= 20)) return "Vênus - Sensualidade";
                if ((m == 5 && d >= 21) || (m == 6 && d <= 20)) return "Mercúrio - Comunicação";
                if ((m == 6 && d >= 21) || (m == 7 && d <= 22)) return "Lua - Lilith";
                if ((m == 7 && d >= 23) || (m == 8 && d <= 22)) return "Sol - Apolo Homossexualidade";
                if ((m == 8 && d >= 23) || (m == 9 && d <= 22)) return "Mercúrio - Hermes";
                if ((m == 9 && d >= 23) || (m == 10 && d <= 22)) return "Vênus Indecisão Dualidade";
                if ((m == 10 && d >= 23) || (m == 11 && d <= 21)) return "Plutão - Hades Ocultismo";
                if ((m == 11 && d >= 22) || (m == 12 && d <= 21)) return "Júpiter Zeus Perversidade";
                if ((m == 12 && d >= 22) || (m == 1 && d <= 19)) return "Saturno - Tempo sexualidade";
                if ((m == 1 && d >= 20) || (m == 2 && d <= 18)) return "Urano - Nova Era";
                return "Leviatã - Orgulho";
            }

            const ano = nascimento.getFullYear();
            let ger = "Antiga";
            if (ano >= 1965 && ano <= 1980) ger = "X";
            else if (ano >= 1981 && ano <= 1996) ger = "Millennial";
            else if (ano >= 1997 && ano <= 2012) ger = "Z";
            else if (ano >= 2013) ger = "Beta";

            let ciclo = anos % 7;
            if (ciclo === 0) ciclo = 7;

            const fases = {
                1: "Aprendizado", 2: "Serviço", 3: "Alianças", 4: "Oportunidades",
                5: "Definição", 6: "Bênção", 7: "Descanso"
            };

            let statusCiclo = "Ciclo inicial (formação)";
            if (anos >= 21 && anos <= 25) statusCiclo = "Ponto de Retorno";
            else if (anos >= 26 && anos <= 27) statusCiclo = "Ainda há Retorno";
            else if (anos >= 28 && anos <= 34) statusCiclo = "Não Retorno";
            else if (anos >= 35 && anos <= 41) statusCiclo = "Retorno Complicado";
            else if (anos >= 42) statusCiclo = "Já Decidido";

            let somaTotal = val.replaceAll("-", "").split("").reduce((a, b) => a + parseInt(b), 0);
            let arcanoNum = somaTotal;
            while (arcanoNum > 22) {
                arcanoNum = arcanoNum.toString().split("").reduce((a, b) => a + parseInt(b), 0);
            }

            let reduzido = arcanoNum;
            while (reduzido > 9) {
                reduzido = reduzido.toString().split("").reduce((a, b) => a + parseInt(b), 0);
            }

            const arcanos = {
                1: "O Mago", 2: "A Sacerdotisa", 3: "A Imperatriz", 4: "O Imperador",
                5: "O Hierofante", 6: "Os Enamorados", 7: "O Carro", 8: "A Justiça",
                9: "O Eremita", 10: "A Roda", 11: "A Força", 12: "O Enforcado",
                13: "A Morte", 14: "Temperança", 15: "O Diabo", 16: "A Torre",
                17: "A Estrela", 18: "A Lua", 19: "O Sol", 20: "Julgamento",
                21: "O Mundo", 22: "O Louco"
            };

            const hebraico = {
                1: "א (Alef)", 2: "ב (Bet)", 3: "ג (Gimel)", 4: "ד (Dalet)",
                5: "ה (He)", 6: "ו (Vav)", 7: "ז (Zayin)", 8: "ח (Chet)",
                9: "ט (Tet)", 10: "י (Yod)", 11: "כ (Kaf)", 12: "ל (Lamed)",
                13: "מ (Mem)", 14: "נ (Nun)", 15: "ס (Samekh)", 16: "ע (Ayin)",
                17: "פ (Pe)", 18: "צ (Tsade)", 19: "ק (Qof)", 20: "ר (Resh)",
                21: "ש (Shin)", 22: "ת (Tav)"
            };

            const hebraicoSignificado = {
                1: "Unidade / início", 2: "Casa / dualidade", 3: "Movimento / crescimento",
                4: "Porta / estrutura", 5: "Revelação / graça", 6: "Conexão / ligação",
                7: "Perfeição espiritual", 8: "Vida / transcendência", 9: "Verdade / bem",
                10: "Ação / mão", 11: "Força / potencial", 12: "Aprendizado",
                13: "Transformação", 14: "Continuidade", 15: "Proteção", 16: "Visão",
                17: "Expressão", 18: "Justiça", 19: "Propósito", 20: "Liderança",
                21: "Poder", 22: "Aliança"
            };

            res.innerHTML = `
                <p>⚜︎ Geração: ${ger}</p>
                <p>☀ Idade: ${anos} anos ${meses} meses</p>
                <p>★ Aniversário em: ${mesesRest}m ${diasRest}d</p>
                <p>☉ Signo: ${signo(d,m)}</p>
                <p>⚔︎ Principado Inimigo: ${planeta(d,m)}</p>
                <p>⏱︎ Ciclo: ${ciclo}º ano - ${fases[ciclo]}</p>
                <p>⚖︎ Status do ciclo: ${statusCiclo}</p>
                <p>Ⅵ Número base: ${reduzido}</p>
                <p>🃟 Arcano: ${arcanoNum} - ${arcanos[arcanoNum]}</p>
                <p>✡ Letra hebraica: ${hebraico[arcanoNum]}</p>
                <p>☤ Significado: ${hebraicoSignificado[arcanoNum]}</p>
            `;
        }
    }, 10);
}

/* =========================
   CALCULADORAS
========================= */
function calcularBastardia() {
    const res = document.getElementById("resultadoBastardia");
    if (!res) return;

    const q1 = document.querySelector('input[name="q1"]:checked');
    const q2 = document.querySelector('input[name="q2"]:checked');
    const q3 = document.querySelector('input[name="q3"]:checked');
    const q4 = document.querySelector('input[name="q4"]:checked');

    if (!q1 || !q2 || !q3 || !q4) {
        res.innerHTML = "⚠️ Responda todas as perguntas";
        return;
    }

    res.className = "scanning";
    res.innerHTML = "🔍 Escaneando origem...";

    setTimeout(() => {
        let pontos = 0;
        if (q1.value === "nao") pontos += 25;
        if (q2.value === "sim") pontos += 25;
        if (q3.value === "sim") pontos += 25;
        if (q4.value === "sim") pontos += 25;

        const porcentagem = pontos;
        let atual = 0;
        res.className = "final";

        const intervalo = setInterval(() => {
            if (atual >= porcentagem) {
                clearInterval(intervalo);
                res.innerHTML = `${porcentagem}% BASTARDIA`;
            } else {
                atual++;
                res.innerHTML = `${atual}%`;
            }
        }, 20);
    }, 1100);
}

function calcularToxico() {
    let pontos = 0;
    for (let i = 1; i <= 5; i++) {
        const resposta = document.querySelector(`input[name="t${i}"]:checked`);
        if (resposta && resposta.value === "sim") pontos++;
    }

    const porcentagem = Math.round((pontos / 5) * 100);
    const res = document.getElementById("resultadoToxico");
    if (!res) return;

    let atual = 0;
    res.innerHTML = "";
    res.classList.add("show");

    const intervalo = setInterval(() => {
        atual++;
        res.innerHTML = `Nível de toxicidade: ${atual}%`;
        if (atual >= porcentagem) clearInterval(intervalo);
    }, 20);

    if (porcentagem < 30) res.style.color = "#00ff88";
    else if (porcentagem < 70) res.style.color = "#ffaa00";
    else res.style.color = "#ff0033";
}

/* =========================
   ACCORDIONS FLUIDOS (MELHORIA PRINCIPAL)
========================= */

// Accordion da pesquisa espiritual
function togglePesquisa() {
    const box = document.getElementById("pesquisaBox");
    const title = document.querySelector(".toggle-title");
    if (!box || !title) return;

    const isOpen = box.classList.contains("open");

    if (isOpen) {
        box.classList.remove("open");
        title.innerHTML = '▼ Espiritual Do Indivíduo <i class="fa-solid fa-hands-praying"></i>';
    } else {
        box.classList.add("open");
        title.innerHTML = '▲ Espiritual Do Indivíduo <i class="fa-solid fa-hands-praying"></i>';
    }
}

// Accordion geral (todos os .accordion-title)
document.querySelectorAll(".accordion-title").forEach(title => {
    title.addEventListener("click", () => {
        const content = title.nextElementSibling;
        if (!content || !content.classList.contains("accordion-content")) return;

        const isOpen = content.classList.contains("open");

        // Fecha todos os outros
        document.querySelectorAll(".accordion-content.open").forEach(c => {
            c.classList.remove("open");
        });

        document.querySelectorAll(".accordion-title").forEach(t => {
            t.innerHTML = t.innerHTML.replace("▲", "▼");
        });

        // Abre o clicado (se não estava aberto)
        if (!isOpen) {
            content.classList.add("open");
            title.innerHTML = title.innerHTML.replace("▼", "▲");
        }
    });
});

/* =========================
   MODAIS E MENU
========================= */
function toggleInfo() {
    const box = document.getElementById("infoBox");
    if (!box) return;
    box.style.display = box.style.display === "flex" ? "none" : "flex";
}

function toggleDica(id) {
    const box = document.getElementById(id);
    if (!box) return;
    box.style.display = box.style.display === "flex" ? "none" : "flex";
}

function toggleMenu() {
    const menu = document.getElementById("menuLupa");
    const overlay = document.getElementById("overlayMenu");
    if (!menu || !overlay) return;

    menu.classList.toggle("active");
    overlay.classList.toggle("active");
}

function buscarReclameAqui() {
    const nome = document.getElementById("reclameAqui")?.value.trim();
    if (!nome) return alert("Digite um nome!");
    window.open(`https://www.google.com/search?q=${encodeURIComponent(nome)}+reclame+aqui`, "_blank");
}

/* =========================
   SINCRONIZAÇÃO USERNAMES
========================= */
function syncAdultUsernames() {
    const inputs = document.querySelectorAll('.adult-username');
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            const value = this.value.trim();
            inputs.forEach(other => {
                if (other !== this) other.value = value;
            });
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    syncAdultUsernames();
});
