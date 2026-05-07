// Array com 36 Ideias/Produtos
const ideias = [
    { tag: "Conceito", t: "O que é intolerância online?", c: "É a negação da dignidade humana no ambiente digital. Manifesta-se como ódio direcionado a grupos historicamente vulnerabilizados para excluí-los do espaço público.", i: "Diferencie 'não gostar' de 'não aceitar o direito de existência'." },
    { tag: "Tática", t: "O Ódio Codificado", c: "Extremistas utilizam ironia e 'apitos de cachorro' (códigos ocultos) como escudo. A justificativa de 'era só piada' serve para mascarar e normalizar o preconceito.", i: "O humor frequentemente atua como a porta de entrada para a radicalização." },
    { tag: "Caso Real", t: "Condenações de Vini Jr.", c: "Em 2024, a Justiça espanhola proferiu as primeiras condenações criminais por racismo em estádios devido aos ataques ao jogador. Um marco gerado por pressão internacional.", i: "Evidencia que o ódio online exige consequências no mundo físico." },
    { tag: "Tecnologia", t: "Deepfakes e Misoginia", c: "O uso alarmante de Inteligência Artificial para gerar imagens e vídeos falsos visando difamar, assediar e expor mulheres públicas e anônimas nas redes.", i: "A IA ampliou a escala e a agressividade do assédio virtual." },
    { tag: "Dilema", t: "Liberdade ou Abuso?", c: "A Primeira Emenda americana protege quase tudo. No Brasil, juridicamente, nenhum direito é absoluto; quando fere a dignidade alheia e configura crime, torna-se abuso.", i: "A grande questão: Quais são os limites democráticos do que pode ser dito?" },
    { tag: "Polícia", t: "A Radicalização no Discord", c: "Operações da Polícia Federal desarticularam servidores focados em cooptação de adolescentes, gamificação de automutilação, racismo e misoginia extrema.", i: "Os espaços focados em jogos tornaram-se alvos fáceis para recrutamento extremista." },
    { tag: "Dado", t: "O Paradoxo Brasileiro", c: "O Brasil lidera o ranking global de tempo de uso de telas (média de 9h/dia). Nossa vida cívica ocorre sob lógicas de algoritmos de plataformas estrangeiras.", i: "Hiperconectividade sem educação digital gera vulnerabilidade em massa." },
    { tag: "Conceito", t: "Discurso de Ódio vs. Opinião", c: "Crítica é sobre ideias; discurso de ódio é atacar, ameaçar ou inferiorizar alguém por suas características inerentes (raça, gênero, orientação sexual, religião).", i: "O ódio não busca o debate acadêmico, mas a destruição moral do alvo." },
    { tag: "Tática", t: "A Arma do Doxxing", c: "A prática de vasculhar e vazar dados pessoais (endereço, telefone, documentos) de alvos online para incentivar perseguições e agressões no mundo físico.", i: "A privacidade online é, na verdade, uma questão de segurança física." },
    { tag: "Tecnologia", t: "O Desafio dos Chatbots", c: "Modelos de linguagem (LLMs) têm sido usados via 'jailbreaks' (burlar regras da IA) para gerar textos e roteiros de ódio em escala industrial em questão de segundos.", i: "A automatização da intolerância diminui o esforço para atacar." },
    { tag: "Dado", t: "A Explosão da SaferNet", c: "O Brasil vem registrando recordes anuais (mais de 200 mil denúncias) de crimes virtuais, com destaque para a produção e compartilhamento de material extremista turbinado por IA.", i: "A importância da denúncia civil como ferramenta de mapeamento." },
    { tag: "Algoritmo", t: "A Economia da Atenção", c: "As plataformas lucram com a retenção do usuário. Conteúdos que geram indignação, conflito e fúria retêm as pessoas logadas por muito mais tempo do que a harmonia.", i: "A arquitetura das redes é projetada para monetizar o extremismo." },
    { tag: "Fenômeno", t: "Câmaras de Eco (Bolhas)", c: "As redes nos cercam de perspectivas idênticas às nossas. Sem o contraditório, qualquer opinião divergente é percebida como um ataque pessoal, gerando agressividade imediata.", i: "O algoritmo elimina o diálogo e fomenta o fanatismo digital." },
    { tag: "Psicologia", t: "Efeito de Desinibição", c: "A sensação de invisibilidade, anonimato e a falta de contato visual na internet reduzem a empatia, fazendo pessoas normais agirem com crueldade atípica.", i: "A tela do smartphone atua como um escudo moral para o agressor." },
    { tag: "Caso Real", t: "Mianmar e o Genocídio", c: "O caso mais grave já documentado pela ONU: o uso deliberado do Facebook pelas forças armadas locais para incitar ódio e coordenar o genocídio da minoria Rohingya.", i: "O discurso digital não fica na internet; ele arma mãos na vida real." },
    { tag: "Conceito", t: "A Velocidade da Mentira", c: "O clássico estudo do MIT comprovou que desinformação e discursos odiosos se propagam até 6 vezes mais rápido e mais longe do que informações verídicas.", i: "O apelo emocional do ódio facilita sua viralização pandêmica." },
    { tag: "Caso STF", t: "A Crise do X/Twitter (2024)", c: "O STF suspendeu o X no Brasil após Elon Musk se recusar a bloquear contas que atentavam contra o Estado Democrático. O embate testou a força das leis locais.", i: "Soberania nacional versus o absolutismo das corporações Big Tech." },
    { tag: "Caso STF", t: "O Recuo do Bilionário", c: "Após alegar censura e sofrer prejuízos, o X voltou atrás, pagou as multas e adequou-se às ordens do STF para poder operar novamente no Brasil.", i: "Demonstração de que nenhuma corporação privada é maior que a Constituição." },
    { tag: "Geopolítica", t: "A Lei do TikTok nos EUA", c: "Os Estados Unidos aprovaram legislações forçando a venda ou banimento do TikTok sob alegação de segurança nacional e manipulação algorítmica de jovens.", i: "O limite da liberdade na internet esbarra cada vez mais em conflitos globais." },
    { tag: "Lei", t: "A Constituição Federal", c: "Nossa Carta Magna é clara: garante a liberdade de expressão, mas veda o anonimato e criminaliza o racismo de forma inafiançável e imprescritível.", i: "O direito individual termina quando fere a existência do coletivo." },
    { tag: "Debate", t: "O Marco Civil da Internet", c: "O Artigo 19 exige ordem judicial para que a plataforma remova conteúdo. O debate no STF é: elas deveriam ser punidas por não removerem crimes evidentes sozinhas?", i: "A lentidão da Justiça entra em atrito com a instantaneidade do dano online." },
    { tag: "Nacional", t: "PL das Fake News", c: "O intenso debate no Congresso sobre o PL 2630, que busca responsabilizar as plataformas por algoritmos viciados e regulamentar o ambiente digital no Brasil.", i: "O equilíbrio delicado entre evitar a censura governamental e frear o crime online." },
    { tag: "Fenômeno", t: "A Espiral e a 'Red Pill'", c: "Movimentos focados em jovens que, usando o algoritmo, promovem discursos de ódio misóginos mascarados de 'desenvolvimento pessoal e disciplina'.", i: "Como a frustração juvenil é manipulada e armada por influenciadores." },
    { tag: "Cultura", t: "Indústria do Cancelamento", c: "O linchamento virtual como forma de entretenimento. O cancelamento deixou de ser uma ferramenta de justiça social e virou um tribunal de exceção sem direito de defesa.", i: "Punir implacavelmente o erro alheio gera uma falsa sensação de superioridade." },
    { tag: "Lei", t: "O DSA da União Europeia", c: "A Lei de Serviços Digitais da Europa é o regulamento mais duro do mundo, prevendo multas de até 6% do faturamento global para plataformas complacentes com o ódio.", i: "O mundo caminha ativamente para o fim da autorregulação corporativa." },
    { tag: "Política", t: "IA e Milícias Digitais", c: "O uso de redes coordenadas para destruir reputações e disparar ódio direcionado em épocas eleitorais, transformando a desinformação em ferramenta de poder.", i: "A ameaça direta e calculada do ódio algorítmico ao sistema democrático." },
    { tag: "Mercado", t: "O Êxodo dos Anunciantes", c: "Marcas globais como Disney e Apple retiraram bilhões em anúncios de plataformas que flexibilizaram regras e permitiram a volta de perfis neonazistas e extremistas.", i: "A pressão econômica de grandes marcas é hoje o regulador mais rápido." },
    { tag: "Ação", t: "Desmonetização / Shadowban", c: "A melhor resposta das plataformas não é apenas apagar, mas reduzir ativamente o alcance e cortar a renda de quem produz discurso de ódio como profissão.", i: "Cortar a recompensa financeira e o alcance asfixia a intolerância." },
    { tag: "Tecnologia", t: "O Limite da Moderação por IA", c: "Plataformas usam inteligência artificial para apagar ódio em tempo real, mas as máquinas falham rotineiramente ao interpretar gírias, ironias e dialetos regionais.", i: "A tecnologia sozinha é incapaz de resolver o problema puramente humano da linguagem." },
    { tag: "Dilema", t: "Quem Modera os Moderadores?", c: "Se o Estado julga, pode haver censura autoritária. Se as empresas julgam, a decisão visa apenas o lucro. O equilíbrio exige um modelo de co-regulação multissetorial.", i: "Este é considerado o maior gargalo jurídico da modernidade." },
    { tag: "Saúde", t: "Celulares e Escolas", c: "Devido ao impacto do cyberbullying, distúrbios de autoimagem e radicalização precoce, diversos governos avançaram na proibição total de smartphones no ambiente escolar.", i: "A necessidade urgente de criar refúgios digitais para a formação cognitiva." },
    { tag: "Justiça", t: "Crimes de Reputação", c: "Calúnia, injúria e difamação não deixam de ser crimes penais só porque foram digitados num teclado. O rastro digital serve como prova em condenações.", i: "Aquilo que o usuário apaga nas redes, os provedores ainda guardam." },
    { tag: "Solução", t: "A Educação Midiática", c: "Mais importante que punir é vacinar a população. A inclusão da educação digital nas escolas ensina a interpretar algoritmos, checar fontes e rejeitar táticas de ódio.", i: "O pensamento analítico e crítico é a melhor defesa contra a manipulação." },
    { tag: "Ação", t: "A Regra de Ouro do Usuário", c: "É fundamental denunciar. Jamais comente ou responda a postagens de ódio — o algoritmo entende a sua repulsa como engajamento e a usa para espalhar mais o conteúdo.", i: "Não alimente com sua visibilidade os perfis nocivos (Não dê palco para troll)." },
    { tag: "Debate", t: "Revisando a Enquete", c: "Após compreender os danos sociais reais, as táticas de manipulação, os deepfakes e os lucros corporativos: sua percepção sobre a liberdade de expressão se alterou?", i: "Momento chave para convidar a turma à reflexão coletiva." },
    { tag: "Conclusão", t: "A Rua Digital", c: "'Liberdade de expressão não isenta o indivíduo de consequências'. A internet não é um multiverso sem regras; é um espaço público que exige civilidade e leis.", i: "A rede é, em essência, um espelho cristalino do que nós escolhemos tolerar." }
];

// Mapeia o índice original para manter o número correto nos cards e a cor original
const ideiasComIndex = ideias.map((ideia, index) => {
    return { ...ideia, originalIndex: index };
});

const coresGoogle = ['#4285F4', '#EA4335', '#FBBC05', '#34A853'];

// Elementos HTML
const gridProdutos = document.getElementById('grid-produtos');
const filtrosContainer = document.getElementById('filtros');

// Extrai as categorias únicas
const categorias = ["Todos", ...new Set(ideias.map(i => i.tag))].sort();

// Função que renderiza os botões de filtro
function renderizarFiltros() {
    filtrosContainer.innerHTML = '';
    
    categorias.forEach(cat => {
        const btn = document.createElement('button');
        btn.className = 'btn-filtro';
        btn.innerText = cat;
        // O botão "Todos" começa ativo
        if(cat === "Todos") btn.classList.add('ativo');
        
        btn.addEventListener('click', () => {
            // Remove ativo de todos os botões e coloca no clicado
            document.querySelectorAll('.btn-filtro').forEach(b => b.classList.remove('ativo'));
            btn.classList.add('ativo');
            
            // Filtra e renderiza os cards
            filtrarCards(cat);
        });
        
        filtrosContainer.appendChild(btn);
    });
}

// Função que renderiza os cards baseada num array filtrado
function renderizarCards(arrayFiltrado) {
    gridProdutos.innerHTML = ''; // Limpa o grid atual
    
    if(arrayFiltrado.length === 0) {
        gridProdutos.innerHTML = '<p style="text-align: center; width: 100%; grid-column: 1 / -1;">Nenhum argumento encontrado.</p>';
        return;
    }

    arrayFiltrado.forEach(ideia => {
        // Usa o índice original para garantir que a cor e o número sejam consistentes
        const corAtual = coresGoogle[ideia.originalIndex % coresGoogle.length];
        const numeroVisual = (ideia.originalIndex + 1).toString().padStart(2, '0');

        const card = document.createElement('div');
        card.className = 'card';
        card.style.borderTopColor = corAtual;

        card.innerHTML = `
            <div class="tag" style="background-color: ${corAtual}">${ideia.tag}</div>
            <div class="card-number">${numeroVisual}</div>
            <h2 class="card-title">${ideia.t}</h2>
            <p class="card-text">${ideia.c}</p>
            <div class="card-insight">
                <span style="color: ${corAtual}; font-weight: 900; font-size: 1.1rem;">💡 DICA:</span><br>
                ${ideia.i}
            </div>
        `;

        gridProdutos.appendChild(card);
    });
}

// Função que aplica o filtro lógico
function filtrarCards(categoria) {
    if (categoria === "Todos") {
        renderizarCards(ideiasComIndex);
    } else {
        const filtrados = ideiasComIndex.filter(ideia => ideia.tag === categoria);
        renderizarCards(filtrados);
    }
}

// Inicia a aplicação
renderizarFiltros();
renderizarCards(ideiasComIndex);

// --- PINTANDO AS PALAVRAS NO H1 ---
const elementoTitulo = document.getElementById('titulo-principal');
let textoOriginal = elementoTitulo.innerText;

// Colore "Alguns" de Azul e "tretas" de Vermelho
let novoHTML = textoOriginal
    .replace('Alguns', '<span style="color: var(--g-blue)">Alguns</span>')
    .replace('tretas', '<span style="color: var(--g-red)">tretas</span>');

elementoTitulo.innerHTML = novoHTML;