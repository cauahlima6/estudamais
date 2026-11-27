// BANCO DE DADOS COMPLETO DA PLATAFORMA (ESTUDA+)
const database = {
    materias: [
        { 
            id: "ingles", 
            nome: "Inglês", 
            icone: "fa-language", 
            desc: "Interpretação de Textos, Tempos Verbais e Gramática", 
            assuntos: [
                { id: "ingles_1", titulo: "Interpretação de Textos", resumo: "Compreensão da mensagem principal e técnicas de leitura.", conteudo: "A interpretação de textos em inglês consiste em compreender a mensagem principal e identificar informações específicas. Técnicas como skimming (leitura rápida para entender o assunto) e scanning (busca de informações específicas) facilitam a compreensão. O contexto, os títulos e as palavras conhecidas ajudam a entender textos mesmo sem traduzir todas as palavras.", formulas: "Dica: Utilize skimming e scanning para otimizar o tempo de leitura." },
                { id: "ingles_2", titulo: "Tempos Verbais", resumo: "Indicação de quando uma ação acontece.", conteudo: "Os tempos verbais indicam quando uma ação acontece. O Simple Present expressa hábitos e fatos gerais, como I study every day (Eu estudo todos os dias). O Simple Past indica ações concluídas no passado. O Present Continuous descreve ações em andamento, enquanto will e going to podem expressar situações futuras.", formulas: "Simple Past: Ações concluídas no passado." },
                { id: "ingles_3", titulo: "Pronomes e Verbos Auxiliares", resumo: "Substituição de substantivos e formação de estruturas.", conteudo: "Os pronomes substituem ou acompanham substantivos. Exemplos: I (eu), you (você), he (ele), she (ela) e they (eles ou elas). Os auxiliares do e does são usados para formar perguntas e negativas no presente simples; did é utilizado no passado simples. Exemplo: Do you like music? (Você gosta de música?).", formulas: "Auxiliares (Presente): Do / Does | (Passado): Did" },
                { id: "ingles_4", titulo: "Vocabulário e Falsos Cognatos", resumo: "Cognatos verdadeiros e falsos amigos na tradução.", conteudo: "O vocabulário corresponde ao conjunto de palavras de um idioma. Os cognatos possuem escrita e significado semelhantes em português e inglês, como important (importante). Os falsos cognatos parecem semelhantes, mas apresentam significados diferentes. Por exemplo, actually significa “na verdade”, e parents significa “pais”.", formulas: "Actually = Na verdade | Parents = Pais" },
                { id: "ingles_5", titulo: "Modal Verbs", resumo: "Expressões de possibilidade, obrigação e conselho.", conteudo: "Os verbos modais expressam possibilidade, capacidade, permissão, obrigação ou conselho. Can indica capacidade ou permissão; could pode expressar capacidade no passado ou pedidos educados; should indica conselho; must expressa obrigação ou dedução forte; e may pode indicar possibilidade ou permissão. Exemplo: You should study (Você deveria estudar).", formulas: "Should = Conselho | Must = Obrigação" }
            ]
        },
        { 
            id: "historia", 
            nome: "História", 
            icone: "fa-landmark", 
            desc: "Brasil Colônia, Guerras e Movimentos Sociais", 
            assuntos: [
                { id: "historia_1", titulo: "Brasil Colônia", resumo: "Pacto colonial, economia açucareira e escravidão.", conteudo: "O período colonial brasileiro começou no século XVI e terminou com a independência, em 1822. A economia foi marcada pela exploração de recursos naturais, produção de açúcar, mineração e trabalho escravizado. Portugal controlava politicamente a colônia e grande parte de suas relações comerciais. Povos indígenas e africanos resistiram à exploração e contribuíram profundamente para a formação cultural brasileira.", formulas: "Período: Século XVI até 1822" },
                { id: "historia_2", titulo: "Revolução Industrial", resumo: "Mecanização, fábricas e transformação social.", conteudo: "A Revolução Industrial começou na Inglaterra, na segunda metade do século XVIII. Foi marcada pela utilização de máquinas, expansão das fábricas e substituição gradual de formas artesanais de produção. O crescimento industrial aumentou a produção e estimulou a urbanização, mas também provocou problemas sociais, como jornadas extensas, condições de trabalho perigosas e exploração de trabalhadores.", formulas: "Início: Inglaterra, 2ª metade do século XVIII" },
                { id: "historia_3", titulo: "Primeira e Segunda Guerra Mundial", resumo: "Conflitos globais, imperialismo e totalitarismos.", conteudo: "A Primeira Guerra Mundial ocorreu entre 1914 e 1918 e foi causada por um conjunto de rivalidades imperialistas, nacionalismos e alianças militares. A Segunda Guerra Mundial aconteceu entre 1939 e 1945, envolvendo a expansão nazista e fascista e conflitos em diferentes continentes. As duas guerras provocaram enormes perdas humanas e transformações políticas e econômicas internacionais.", formulas: "1ª Guerra: 1914-1918 | 2ª Guerra: 1939-1945" },
                { id: "historia_4", titulo: "Guerra Fria", resumo: "Polarização mundial entre Capitalismo e Socialismo.", conteudo: "A Guerra Fria foi uma disputa entre Estados Unidos e União Soviética após a Segunda Guerra Mundial. Os países representavam sistemas políticos e econômicos diferentes: capitalismo e socialismo soviético. O período foi marcado por corrida armamentista, competição espacial, propaganda ideológica e conflitos indiretos. Seu encerramento está associado ao fim dos regimes socialistas no Leste Europeu e à dissolução da União Soviética, em 1991.", formulas: "Fim: 1991 (Dissolução da URSS)" },
                { id: "historia_5", titulo: "Ditadura Militar no Brasil", resumo: "Regime de exceção, censura e redemocratização.", conteudo: "A ditadura militar brasileira começou em 1964 e terminou em 1985. Durante esse período, houve restrições às liberdades políticas, censura, perseguição a opositores e violações de direitos humanos. Também ocorreram transformações econômicas e investimentos em infraestrutura, acompanhados de desigualdades e problemas econômicos. A mobilização social contribuiu para a redemocratização, consolidada juridicamente pela Constituição de 1988.", formulas: "Período: 1964 - 1985 | Constituição: 1988" }
            ]
        },
        { 
            id: "matematica", 
            nome: "Matemática", 
            icone: "fa-calculator", 
            desc: "Álgebra, Geometria, Funções e Estatística", 
            assuntos: [
                {
                    id: "mat_1",
                    titulo: "Razão, Proporção e Regra de Três",
                    resumo: "Comparação de grandezas e proporções numéricas.",
                    conteudo: "A razão compara duas grandezas por meio de uma divisão. A proporção representa a igualdade entre duas razões. A regra de três permite descobrir valores desconhecidos em relações proporcionais. Por exemplo, se 2 cadernos custam R$ 20, então 5 cadernos custam R$ 50, considerando o mesmo preço por unidade.",
                    imagem: "img/exemplo-razao.png",
                    formulas: "Razão = A / B"
                },
                { id: "mat_2", titulo: "Porcentagem e Matemática Financeira", resumo: "Cálculos de descontos, juros simples e compostos.", conteudo: "A porcentagem representa uma quantidade em relação a 100. É utilizada para calcular descontos, aumentos, impostos e juros. Por exemplo, 20% de R$ 200 corresponde a R$ 40. Na matemática financeira, os juros simples são calculados sobre o capital inicial, enquanto os juros compostos incidem sobre o valor acumulado a cada período.", imagem: "img/porcentagem.png", formulas: "Juros Simples: J = C * i * t" },
                { id: "mat_3", titulo: "Funções do 1º e 2º Grau", resumo: "Estudo de retas e parábolas na álgebra.", conteudo: "A função do primeiro grau possui a forma f(x)=ax+b, com a≠0, e seu gráfico é uma reta. A função do segundo grau possui a forma f(x)=ax²+bx+c, com a≠0, e seu gráfico é uma parábola. Essas funções ajudam a representar situações envolvendo preços, movimentos, crescimento e variações entre grandezas.", imagem: "img/exemplos.png", formulas: "1º Grau: f(x) = ax + b | 2º Grau: f(x) = ax² + bx + c" },
                { id: "mat_4", titulo: "Geometria Plana e Espacial", resumo: "Áreas, perímetros e volumes de sólidos.", conteudo: "A geometria plana estuda figuras bidimensionais, como triângulos, quadrados e círculos, utilizando conceitos de área e perímetro. A geometria espacial analisa sólidos tridimensionais, como cubos, cilindros, cones e esferas, incluindo cálculos de área e volume. A área de um retângulo é A=b·h, enquanto o volume de um cubo de aresta a é V=a³.", imagem: "img/geometria-plana-espacial.png", formulas: "Área Retângulo: A = b * h | Volume Cubo: V = a³" },
                { id: "mat_5", titulo: "Probabilidade e Estatística", resumo: "Cálculo de chances e interpretação de dados.", conteudo: "A probabilidade estuda as chances de acontecimentos ocorrerem. Em situações com resultados igualmente prováveis, divide-se a quantidade de resultados favoráveis pela quantidade total de resultados possíveis. A estatística organiza e interpreta dados por meio de tabelas, gráficos e medidas como média, mediana e moda.", imagem: "img/probabilidade.png", formulas: "Probabilidade = (Casos Favoráveis) / (Casos Possíveis)" }
            ]
        },
        { 
            id: "fisica", 
            nome: "Física", 
            icone: "fa-atom", 
            desc: "Cinemática, Leis de Newton e Óptica", 
            assuntos: [
                { id: "fis_1", titulo: "Cinemática", resumo: "Estudo dos movimentos e grandezas fundamentais.", conteudo: "A Cinemática estuda os movimentos sem investigar diretamente suas causas. Suas principais grandezas são posição, deslocamento, velocidade, aceleração e tempo. A velocidade média é calculada pela divisão do deslocamento pelo intervalo de tempo.", imagem: "img/todas-as-formulas-de-fisica.png" , formulas: "Velocidade Média: Vm = ΔS / Δt" },
                { id: "fis_2", titulo: "Leis de Newton", resumo: "Dinâmica e relação entre forças e movimento.", conteudo: "As três leis de Newton explicam a relação entre forças e movimento. A primeira é a Lei da Inércia. A segunda relaciona força resultante, massa e aceleração por F=ma. A terceira afirma que forças de interação entre dois corpos possuem mesma intensidade e sentidos opostos.", imagem: "img/todas-as-formulas-de-fisica.png" , formulas: "2ª Lei de Newton: F = m * a" },
                { id: "fis_3", titulo: "Eletrodinâmica", resumo: "Cargas em movimento, corrente e Lei de Ohm.", conteudo: "A Eletrodinâmica estuda as cargas elétricas em movimento. Seus principais conceitos são corrente elétrica, tensão e resistência. A Lei de Ohm, para resistores ôhmicos, é representada por U=R·I.", imagem: "img/todas-as-formulas-de-fisica.png" , formulas: "Lei de Ohm: U = R * I" },
                { id: "fis_4", titulo: "Ondulatória", resumo: "Propagação de energia por meio de ondas.", conteudo: "A Ondulatória estuda a propagação de ondas, que transportam energia. As ondas mecânicas precisam de um meio material, como ocorre com o som. Já as ondas eletromagnéticas, como a luz, podem se propagar no vácuo.", imagem: "img/todas-as-formulas-de-fisica.png", formulas: "Equação Fundamental: V = λ * f" },
                { id: "fis_5", titulo: "Óptica", resumo: "Estudo da luz, reflexão e refração.", conteudo: "A Óptica estuda a luz e sua interação com os materiais. A reflexão ocorre quando a luz retorna ao meio de origem após atingir uma superfície. A refração acontece quando a luz passa de um meio para outro e sua velocidade muda.", imagem: "img/todas-as-formulas-de-fisica.png" , formulas: "Reflexão: Ângulo de incidência = Ângulo de reflexão" }
            ]
        },
        { 
            id: "quimica", 
            nome: "Química", 
            icone: "fa-flask", 
            desc: "Átomos, Tabela Periódica e Reações", 
            assuntos: [
                { id: "qui_1", titulo: "Estrutura Atômica", resumo: "Prótons, nêutrons, elétrons e modelos atômicos.", conteudo: "A matéria é formada por átomos, constituídos por prótons, nêutrons e elétrons. Os prótons possuem carga positiva, os elétrons carga negativa e os nêutrons são neutros. O número atômico corresponde à quantidade de prótons.", imagem: "img/química.png", formulas: "Número Atômico (Z) = Quantidade de Prótons" },
                { id: "qui_2", titulo: "Tabela Periódica", resumo: "Organização dos elementos por número atômico.", conteudo: "A tabela periódica organiza os elementos químicos de acordo com seus números atômicos e propriedades. As linhas são períodos e as colunas são grupos ou famílias.", imagem: "img/química.png" , formulas:  "Famílias (colunas) = Propriedades semelhantes" },
                { id: "qui_3", titulo: "Ligações Químicas", resumo: "Uniões iônicas, covalentes e metálicas.", conteudo: "As ligações químicas permitem a formação de substâncias por meio da união de átomos. A ligação iônica envolve atração entre íons, a covalente compartilhamento de elétrons e a metálica ocorre nos metais.", imagem: "img/química.png" , formulas: "Iônica (Metal + Ametal) | Covalente (Ametal + Ametal)" },
                { id: "qui_4", titulo: "Reações Químicas", resumo: "Transformações de reagentes em produtos.", conteudo: "As reações químicas transformam reagentes em produtos por meio da reorganização dos átomos. As equações químicas representam essas transformações e devem ser balanceadas.", imagem: "img/química.png" , formulas: "Lei de Lavoisier: Conservação da massa" },
                { id: "qui_5", titulo: "Química Orgânica", resumo: "Estudo dos compostos de carbono.", conteudo: "A Química Orgânica estuda principalmente os compostos de carbono, como hidrocarbonetos, álcoois, aldeídos, cetonas, ácidos carboxílicos e ésteres, presentes em combustíveis e medicamentos.", imagem: "img/química.png" , formulas: "Carbono: Tetravalente (faz 4 ligações)" }
            ]
        },
        { 
            id: "geografia", 
            nome: "Geografia", 
            icone: "fa-earth-americas", 
            desc: "Relevo, Clima, Urbanização e Globalização", 
            assuntos: [
                { id: "geo_1", titulo: "Relevo e Estrutura da Terra", resumo: "Placas tectônicas, intemperismo e erosão.", conteudo: "A Terra apresenta camadas internas como crosta, manto e núcleo. A litosfera está dividida em placas tectônicas que se movimentam, provocando terremotos e vulcanismo.", formulas: "Agentes internos x Agentes externos" },
                { id: "geo_2", titulo: "Clima e Vegetação", resumo: "Fatores climáticos e grandes biomas mundiais.", conteudo: "O clima corresponde ao comportamento médio das condições atmosféricas. É influenciado por latitude, altitude, relevo e maritimidade, determinando a vegetação de cada bioma.", formulas: "Clima = comportamento médio de longo prazo" },
                { id: "geo_3", titulo: "Urbanização", resumo: "Crescimento das cidades e problemas urbanos.", conteudo: "A urbanização é o crescimento da população urbana relacionado à industrialização. Sem planejamento, intensifica problemas como poluição e desigualdade.", formulas: "Crescimento urbano sem planejamento gera periferização" },
                { id: "geo_4", titulo: "Globalização", resumo: "Integração mundial e fluxos de capitais.", conteudo: "A globalização é a intensificação das relações econômicas, culturais e tecnológicas impulsionadas pelos transportes e telecomunicações.", formulas: "Aldeia Global: Redução de distâncias e tempos" },
                { id: "geo_5", titulo: "Problemas Ambientais", resumo: "Desmatamento, poluição e sustentabilidade.", conteudo: "Resultam de atividades humanas e processos naturais. O desenvolvimento sustentável busca conciliar economia, sociedade e conservação ambiental.", formulas: "Sustentabilidade = Presente sem comprometer o futuro" }
            ]
        },
        { 
            id: "biologia", 
            nome: "Biologia", 
            icone: "fa-dna", 
            desc: "Citologia, Genética, Ecologia e Fisiologia", 
            assuntos: [
                { id: "bio_1", titulo: "Citologia", resumo: "Estudo das células eucarióticas e procarióticas.", conteudo: "A Citologia estuda as células. Podem ser procarióticas (sem núcleo) ou eucarióticas (com núcleo). A membrana controla substâncias e as mitocôndrias realizam a respiração celular.", formulas: "Mitocôndria = Respiração celular e energia" },
                { id: "bio_2", titulo: "Genética", resumo: "Hereditariedade, DNA e cromossomos.", conteudo: "A Genética estuda a hereditariedade. O DNA contém informações genéticas organizadas em genes que determinam características hereditárias e variações.", formulas: "DNA -> RNA -> Proteínas" },
                { id: "bio_3", titulo: "Evolução Biológica", resumo: "Seleção natural e adaptação das espécies.", conteudo: "A evolução biológica explica mudanças nas populações. A seleção natural favorece características que aumentam o sucesso reprodutivo no ambiente.", formulas: "Seleção Natural: Sobrevivência do mais apto" },
                { id: "bio_4", titulo: "Ecologia", resumo: "Ecossistemas, cadeias alimentares e energia.", conteudo: "A Ecologia estuda relações entre organismos e ambiente. As cadeias alimentares mostram transferências de energia entre produtores, consumidores e decompositores.", formulas: "Fluxo de energia unidirecional nos níveis tróficos" },
                { id: "bio_5", titulo: "Fisiologia Humana", resumo: "Sistemas orgânicos integrados.", conteudo: "Estuda o funcionamento do organismo. O sistema digestório absorve nutrientes, o respiratório faz trocas gasosas e o circulatório transporta substâncias.", formulas: "Integração sistêmica para manutenção da homeostase" }
            ]
        },
        { 
            id: "portugues", 
            nome: "Português", 
            icone: "fa-book", 
            desc: "Interpretação, Gramática e Redação", 
            assuntos: [
                { id: "pt_1", titulo: "Interpretação de Textos", resumo: "Compreensão, inferências e intenção comunicativa.", conteudo: "A interpretação de textos envolve compreender informações, identificar ideias principais e perceber sentidos construídos pelo autor. Exige análise de contexto e gênero textual.", formulas: "Compreensão (explícito) + Interpretação (inferência)" },
                { id: "pt_2", titulo: "Classes Gramaticais", resumo: "Substantivos, verbos, adjetivos e conectivos.", conteudo: "As classes gramaticais organizam palavras por função. Substantivos nomeiam, adjetivos qualificam e verbos expressam ações ou estados.", imagem: "img/conectivos.png", formulas: "10 Classes Gramaticais ao todo" },
                { id: "pt_3", titulo: "Figuras de Linguagem", resumo: "Metáfora, comparação, hipérbole e ironia.", conteudo: "Recursos para expressividade: metáfora (associação implícita), comparação, hipérbole (exagero), personificação e ironia.", imagem: "img/figuras-de-linguagem.png", formulas: "Metáfora = Comparação implícita" },
                { id: "pt_4", titulo: "Literatura Brasileira", resumo: "Romantismo, Realismo e Modernismo.", conteudo: "Movimentos artísticos como Romantismo, Realismo (Machado de Assis) e Modernismo de 1922, que questionou modelos tradicionais.", imagem: "img/literatura-brasileira.png", formulas: "1922 = Semana de Arte Moderna" },
                { id: "pt_5", titulo: "Produção Textual e Redação", resumo: "Estrutura do texto dissertativo-argumentativo.", conteudo: "Exige introdução (tese), desenvolvimento (argumentos) e conclusão. A coesão conecta as partes e a coerência garante a lógica.", imagem: "img/produção-textual-redacao.png", formulas: "Introdução + 2 Desenvolvimentos + Conclusão" }
            ]
        }
    ],
    exercicios: [
        // MATEMÁTICA
        { id: 1, materia: "matematica", assunto: "Funções do 1º e 2º Grau", dificuldade: "médio", pergunta: "Qual é a coordenada do vértice da parábola da função f(x) = x² - 4x + 3?", alternativas: ["(2, -1)", "(1, 0)", "(-2, 1)", "(3, 0)", "(2, 1)"], correta: 0, explicacao: "O X do vértice é -b/(2a) = 4/2 = 2. Substituindo na função: f(2) = 4 - 8 + 3 = -1. Logo, (2, -1)." },
        { id: 2, materia: "matematica", assunto: "Razão, Proporção e Regra de Três", dificuldade: "fácil", pergunta: "Uma impressora imprime 120 páginas em 4 minutos. Mantendo o mesmo ritmo, quantas páginas ela imprimirá em 15 minutos?", alternativas: ["360 páginas", "400 páginas", "450 páginas", "480 páginas", "600 páginas"], correta: 2, explicacao: "Por regra de três simples diretamente proporcional: 120 / 4 = 30 páginas por minuto. Em 15 minutos: 30 × 15 = 450 páginas." },
        { id: 3, materia: "matematica", assunto: "Porcentagem e Matemática Financeira", dificuldade: "médio", pergunta: "Um capital de R$ 1.000,00 foi aplicado a juros simples com taxa de 2% ao mês durante 6 meses. Qual o valor total dos juros obtidos ao final desse período?", alternativas: ["R$ 60,00", "R$ 100,00", "R$ 120,00", "R$ 200,00", "R$ 1.120,00"], correta: 2, explicacao: "Pela fórmula de juros simples J = C · i · t: J = 1000 × 0,02 × 6 = R$ 120,00." },
        { id: 4, materia: "matematica", assunto: "Geometria Plana e Espacial", dificuldade: "fácil", pergunta: "Um reservatório cúbico possui arestas internas medindo 3 metros cada. Qual é o volume total desse reservatório em metros cúbicos?", alternativas: ["9 m³", "12 m³", "18 m³", "27 m³", "36 m³"], correta: 3, explicacao: "O volume de um cubo é dado por V = a³. Como a = 3 m, temos V = 3³ = 3 × 3 × 3 = 27 m³." },
        { id: 5, materia: "matematica", assunto: "Probabilidade e Estatística", dificuldade: "fácil", pergunta: "Ao lançar um dado comum de 6 faces não viciado, qual é a probabilidade de obter um número primo na face superior?", alternativas: ["1/6", "1/3", "1/2", "2/3", "5/6"], correta: 2, explicacao: "Os números primos no dado são {2, 3, 5}, ou seja, 3 casos favoráveis de 6 possíveis. A probabilidade é 3/6 = 1/2." },

        // PORTUGUÊS
        { id: 6, materia: "portugues", assunto: "Produção Textual e Redação", dificuldade: "fácil", pergunta: "Em um texto dissertativo-argumentativo, o parágrafo de introdução deve conter essencialmente:", alternativas: ["A conclusão final sem relação com o tema", "A apresentação do tema e a tese defendida", "Apenas dados estatísticos longos", "A citação de um autor estrangeiro obrigatório", "A resolução detalhada da proposta de intervenção"], correta: 1, explicacao: "A introdução tem o papel fundamental de contextualizar o tema e apresentar explicitamente o ponto de vista (tese)." },
        { id: 7, materia: "portugues", assunto: "Interpretação de Textos", dificuldade: "fácil", pergunta: "Ao ler um editorial de jornal, o leitor deve distinguir entre fato e opinião. O que caracteriza a inferência na interpretação textual?", alternativas: ["A cópia literal de um trecho do texto", "A dedução de uma informação implícita a partir de pistas textuais e do contexto", "A contagem de parágrafos e linhas", "A análise exclusiva da classe gramatical dos verbos", "O desconhecimento intencional do gênero textual"], correta: 1, explicacao: "Inferir significa concluir algo que não está escrito explicitamente, utilizando as pistas deixadas pelo autor e o contexto." },
        { id: 8, materia: "portugues", assunto: "Classes Gramaticais", dificuldade: "médio", pergunta: "Na frase 'Estudamos muito, portanto alcançaremos nossos objetivos', a palavra destacada 'portanto' é uma conjunção que expressa ideia de:", alternativas: ["Oposição", "Explicação", "Conclusão", "Alternância", "Adição"], correta: 2, explicacao: "'Portanto' é uma conjunção coordenativa conclusiva, introduzindo uma consequência lógica da oração anterior." },
        { id: 9, materia: "portugues", assunto: "Figuras de Linguagem", dificuldade: "fácil", pergunta: "Na frase 'Já te disse milhões de vezes para organizar seus materiais!', qual figura de linguagem está presente?", alternativas: ["Eufemismo", "Metáfora", "Hipérbole", "Antítese", "Prosopopeia"], correta: 2, explicacao: "A hipérbole consiste no exagero intencional ('milhões de vezes') para dar maior expressividade à ideia." },
        { id: 10, materia: "portugues", assunto: "Literatura Brasileira", dificuldade: "médio", pergunta: "Qual autor brasileiro é o principal expoente do Realismo no Brasil, conhecido pela análise psicológica profunda em obras como 'Dom Casmurro'?", alternativas: ["José de Alencar", "Machado de Assis", "Castro Alves", "Oswald de Andrade", "Graciliano Ramos"], correta: 1, explicacao: "Machado de Assis inaugurou o Realismo brasileiro em 1881 com 'Memórias Póstumas de Brás Cubas' e escreveu 'Dom Casmurro'." },

        // HISTÓRIA
        { id: 11, materia: "historia", assunto: "Guerra Fria", dificuldade: "médio", pergunta: "Qual foi um dos principais marcos do fim simbólico da Guerra Fria?", alternativas: ["A assinatura do Tratado de Versalhes", "A Queda do Muro de Berlim em 1989", "A Crise dos Mísseis em Cuba", "A Guerra do Vietnã", "A criação da ONU"], correta: 1, explicacao: "A Queda do Muro de Berlim em 1989 simbolizou o colapso do bloco soviético e o fim da divisão bipolar." },
        { id: 12, materia: "historia", assunto: "Brasil Colônia", dificuldade: "fácil", pergunta: "Durante o período colonial brasileiro, o chamado 'Pacto Colonial' estabelecia que a colônia deveria:", alternativas: ["Comercializar livremente com qualquer nação europeia", "Manter exclusividade comercial com a metrópole (Portugal)", "Desenvolver indústrias de manufaturados concorrentes", "Abolir imediatamente o trabalho compulsório", "Eleger seus próprios governadores de forma independente"], correta: 1, explicacao: "O Pacto Colonial (exclusivo metropolitano) determinava que o Brasil só podia comprar e vender produtos através de Portugal." },
        { id: 13, materia: "historia", assunto: "Revolução Industrial", dificuldade: "fácil", pergunta: "Em qual país teve início a Primeira Revolução Industrial na segunda metade do século XVIII?", alternativas: ["França", "Alemanha", "Inglaterra", "Estados Unidos", "Itália"], correta: 2, explicacao: "A Inglaterra foi pioneira devido ao acúmulo de capitais, reservas de carvão e ferro, mão de obra disponível e estabilidade política." },
        { id: 14, materia: "historia", assunto: "Primeira e Segunda Guerra Mundial", dificuldade: "médio", pergunta: "Qual evento é considerado o estopim imediato para o início da Primeira Guerra Mundial em 1914?", alternativas: ["A invasão da Polônia pela Alemanha", "O ataque japonês a Pearl Harbor", "O assassinato do arquiduque Francisco Ferdinando em Sarajevo", "A Quebra da Bolsa de Nova York", "A Revolução Russa"], correta: 2, explicacao: "O assassinato do herdeiro do trono austro-húngaro, Francisco Ferdinando, ativou o sistema de alianças militares europeias em 1914." },
        { id: 15, materia: "historia", assunto: "Ditadura Militar no Brasil", dificuldade: "médio", pergunta: "Qual ato institucional decretado em dezembro de 1968 marcou o endurecimento máximo da repressão e da censura durante a Ditadura Militar no Brasil?", alternativas: ["AI-1", "AI-2", "AI-5", "Constituição de 1988", "Lei da Anistia"], correta: 2, explicacao: "O Ato Institucional nº 5 (AI-5) fechou o Congresso Nacional, suspendeu o habeas corpus para crimes políticos e institucionalizou a censura prévia." },

        // INGLÊS
        { id: 16, materia: "ingles", assunto: "Vocabulário e Falsos Cognatos", dificuldade: "fácil", pergunta: "Na língua inglesa, a palavra 'parents' é um clássico falso cognato. Qual é o seu verdadeiro significado em português?", alternativas: ["Parentes", "Pais (pai e mãe)", "Padrastos", "Pessoas idosas", "Amigos da família"], correta: 1, explicacao: "'Parents' significa pai e mãe (pais). Para parentes gerais, utiliza-se 'relatives'." },
        { id: 17, materia: "ingles", assunto: "Interpretação de Textos", dificuldade: "fácil", pergunta: "Qual técnica de leitura em inglês consiste em passar os olhos rapidamente pelo texto apenas para captar a ideia geral ou o tema principal?", alternativas: ["Scanning", "Skimming", "Translation", "Listening", "Spelling"], correta: 1, explicacao: "Skimming é a leitura rápida para compreender o sentido global do texto, enquanto scanning busca dados específicos." },
        { id: 18, materia: "ingles", assunto: "Tempos Verbais", dificuldade: "médio", pergunta: "Assinale a alternativa que completa corretamente a frase no Simple Past: 'She _____ to the library yesterday afternoon.'", alternativas: ["go", "goes", "went", "going", "will go"], correta: 2, explicacao: "'Yesterday' indica passado concluído (Simple Past). O verbo 'go' é irregular e sua forma no passado é 'went'." },
        { id: 19, materia: "ingles", assunto: "Pronomes e Verbos Auxiliares", dificuldade: "fácil", pergunta: "Qual verbo auxiliar completa corretamente a pergunta no Simple Present: '_____ your brother speak English?'", alternativas: ["Do", "Does", "Did", "Are", "Have"], correta: 1, explicacao: "'Your brother' equivale ao pronome 'he' (3ª pessoa do singular), exigindo o auxiliar 'Does' no presente simples." },
        { id: 20, materia: "ingles", assunto: "Modal Verbs", dificuldade: "médio", pergunta: "Na frase 'You look very tired. You should get some rest.', o modal verb 'should' expressa principalmente uma ideia de:", alternativas: ["Proibição severa", "Habilidade física", "Conselho ou recomendação", "Evento no passado", "Permissão formal"], correta: 2, explicacao: "O verbo modal 'should' é utilizado para dar conselhos, sugestões ou recomendações ('você deveria descansar')." },

        // FÍSICA
        { id: 21, materia: "fisica", assunto: "Cinemática", dificuldade: "fácil", pergunta: "Um automóvel percorre uma distância de 240 km em um intervalo de tempo de 3 horas. Qual foi a sua velocidade escalar média nesse percurso?", alternativas: ["60 km/h", "70 km/h", "80 km/h", "90 km/h", "120 km/h"], correta: 2, explicacao: "Pela fórmula Vm = ΔS / Δt, temos Vm = 240 km / 3 h = 80 km/h." },
        { id: 22, materia: "fisica", assunto: "Leis de Newton", dificuldade: "médio", pergunta: "Sobre um bloco de massa 5 kg atua uma força resultante constante de 20 N. De acordo com a 2ª Lei de Newton, qual é a aceleração adquirida pelo bloco?", alternativas: ["2 m/s²", "4 m/s²", "5 m/s²", "25 m/s²", "100 m/s²"], correta: 1, explicacao: "Pela Segunda Lei de Newton (F = m · a): 20 = 5 · a → a = 20 / 5 = 4 m/s²." },
        { id: 23, materia: "fisica", assunto: "Eletrodinâmica", dificuldade: "médio", pergunta: "Um resistor ôhmico de resistência elétrica igual a 10 Ω é atravessado por uma corrente elétrica de 3 A. Qual é a diferença de potencial (tensão) nos terminais desse resistor?", alternativas: ["3,3 V", "7 V", "13 V", "30 V", "300 V"], correta: 3, explicacao: "Aplicando a Primeira Lei de Ohm (U = R · I): U = 10 Ω × 3 A = 30 V." },
        { id: 24, materia: "fisica", assunto: "Ondulatória", dificuldade: "médio", pergunta: "Uma onda periódica possui frequência de 50 Hz e comprimento de onda igual a 2 metros. Qual é a velocidade de propagação dessa onda?", alternativas: ["25 m/s", "52 m/s", "100 m/s", "150 m/s", "200 m/s"], correta: 2, explicacao: "Pela equação fundamental da ondulatória (v = λ · f): v = 2 m × 50 Hz = 100 m/s." },
        { id: 25, materia: "fisica", assunto: "Óptica", dificuldade: "fácil", pergunta: "Quando um raio de luz passa do ar para a água e sofre alteração em sua velocidade de propagação e direção, ocorre o fenômeno óptico denominado:", alternativas: ["Reflexão difusa", "Refração", "Difração", "Polarização", "Absorção total"], correta: 1, explicacao: "A refração da luz ocorre quando ela atravessa a fronteira entre dois meios transparentes diferentes, alterando sua velocidade." },

        // QUÍMICA
        { id: 26, materia: "quimica", assunto: "Estrutura Atômica", dificuldade: "fácil", pergunta: "Um átomo eletricamente neutro possui número atômico Z = 17 e número de massa A = 35. Quantos nêutrons existem no núcleo desse átomo?", alternativas: ["17", "18", "35", "52", "19"], correta: 1, explicacao: "O número de massa é a soma de prótons e nêutrons (A = Z + N). Logo, N = 35 - 17 = 18 nêutrons." },
        { id: 27, materia: "quimica", assunto: "Tabela Periódica", dificuldade: "fácil", pergunta: "Na Tabela Periódica atual, os elementos químicos estão organizados em ordem crescente de:", alternativas: ["Massa atômica", "Raio atômico", "Número atômico", "Eletronegatividade", "Ponto de fusão"], correta: 2, explicacao: "A Tabela Periódica moderna organiza os elementos em ordem crescente de número atômico (quantidade de prótons)." },
        { id: 28, materia: "quimica", assunto: "Ligações Químicas", dificuldade: "médio", pergunta: "O cloreto de sódio (NaCl), conhecido como sal de cozinha, é formado pela atração eletrostática entre cátions Na⁺ e ânions Cl⁻. Que tipo de ligação química ocorre nesse composto?", alternativas: ["Ligação covalente apolar", "Ligação metálica", "Ligação iônica", "Ligação de hidrogênio", "Ligação covalente dativa"], correta: 2, explicacao: "A ligação iônica ocorre pela transferência definitiva de elétrons entre um metal (sódio) e um ametal (cloro), formando íons." },
        { id: 29, materia: "quimica", assunto: "Reações Químicas", dificuldade: "fácil", pergunta: "De acordo com a Lei de Lavoisier (Lei da Conservação das Massas), em uma reação química realizada em sistema fechado:", alternativas: ["A massa dos produtos é sempre maior que a dos reagentes", "A soma das massas dos reagentes é igual à soma das massas dos produtos", "Os átomos são destruídos para gerar energia", "Não há rearranjo de átomos", "A massa final depende apenas dos catalisadores"], correta: 1, explicacao: "Segundo Lavoisier, 'na natureza nada se cria, nada se perde, tudo se transforma': a massa total antes e depois da reação permanece constante." },
        { id: 30, materia: "quimica", assunto: "Química Orgânica", dificuldade: "fácil", pergunta: "Uma das principais características do átomo de carbono que permite a enorme variedade de compostos orgânicos é ser tetravalente, ou seja, ele realiza:", alternativas: ["2 ligações químicas", "3 ligações químicas", "4 ligações químicas", "6 ligações químicas", "8 ligações químicas"], correta: 2, explicacao: "Por possuir 4 elétrons na camada de valência, o carbono é tetravalente e realiza 4 ligações covalentes para atingir estabilidade." },

        // GEOGRAFIA
        { id: 31, materia: "geografia", assunto: "Relevo e Estrutura da Terra", dificuldade: "fácil", pergunta: "Os terremotos e o vulcanismo são fenômenos naturais provocados principalmente pela dinâmica de qual camada da Terra?", alternativas: ["Núcleo interno sólido", "Litosfera, dividida em placas tectônicas", "Troposfera", "Hidrosfera oceânica", "Exosfera"], correta: 1, explicacao: "A litosfera é fragmentada em placas tectônicas que se movimentam sobre a astenosfera, gerando abalos sísmicos e vulcanismo nas bordas." },
        { id: 32, materia: "geografia", assunto: "Clima e Vegetação", dificuldade: "médio", pergunta: "Qual fator geográfico explica o fato de cidades localizadas em grandes altitudes apresentarem temperaturas médias mais baixas do que cidades próximas ao nível do mar na mesma latitude?", alternativas: ["Maritimidade", "Altitude", "Continentalidade", "Correntes marítimas quentes", "Longitude"], correta: 1, explicacao: "Quanto maior a altitude, mais rarefeito é o ar e menor é a retenção de calor, fazendo a temperatura diminuir." },
        { id: 33, materia: "geografia", assunto: "Urbanização", dificuldade: "médio", pergunta: "O processo de urbanização acelerada e sem planejamento adequado nos países em desenvolvimento costuma intensificar qual fenômeno socioespacial?", alternativas: ["Redução das desigualdades sociais", "Macrocefalia urbana e periferização", "Fim do déficit habitacional", "Êxodo urbano generalizado", "Desaparecimento das regiões metropolitanas"], correta: 1, explicacao: "O crescimento urbano desordenado gera macrocefalia urbana (inchaço das cidades), déficit de moradia, favelização e periferização." },
        { id: 34, materia: "geografia", assunto: "Globalização", dificuldade: "fácil", pergunta: "O conceito de 'Aldeia Global', associado à globalização atual, refere-se principalmente:", alternativas: ["Ao retorno da economia agrária de subsistência", "À integração mundial impulsionada pelos avanços nos transportes e telecomunicações", "Ao isolamento cultural entre os continentes", "À extinção do comércio internacional", "Ao fim das redes digitais de informação"], correta: 1, explicacao: "A evolução dos meios de comunicação e transporte encurtou as distâncias relativas, conectando fluxos financeiros, culturais e informacionais." },
        { id: 35, materia: "geografia", assunto: "Problemas Ambientais", dificuldade: "fácil", pergunta: "O conceito de desenvolvimento sustentável propõe:", alternativas: ["Paralisar totalmente qualquer atividade econômica", "Suprir as necessidades da geração atual sem comprometer a capacidade das futuras gerações", "Explorar todos os recursos naturais antes que se esgotem", "Substituir áreas florestais por monoculturas extensivas", "Priorizar apenas o lucro industrial a curto prazo"], correta: 1, explicacao: "Desenvolvimento sustentável busca o equilíbrio entre crescimento econômico, justiça social e preservação ambiental para o futuro." },

        // BIOLOGIA
        { id: 36, materia: "biologia", assunto: "Citologia", dificuldade: "fácil", pergunta: "Qual organela citoplasmática é responsável pela respiração celular e pela produção da maior parte da energia (ATP) nas células eucarióticas?", alternativas: ["Ribossomo", "Lisossomo", "Mitocôndria", "Complexo Golgiense", "Centríolo"], correta: 2, explicacao: "As mitocôndrias realizam a respiração celular aeróbia, oxidando moléculas orgânicas para gerar energia na forma de ATP." },
        { id: 37, materia: "biologia", assunto: "Genética", dificuldade: "fácil", pergunta: "De acordo com o dogma central da Biologia Molecular, qual é o fluxo normal da informação genética na célula?", alternativas: ["Proteína → RNA → DNA", "DNA → RNA → Proteína", "RNA → DNA → Lipídio", "Lipídio → DNA → Proteína", "DNA → Carboidrato → RNA"], correta: 1, explicacao: "O DNA é transcrito em RNA mensageiro (transcrição), que posteriormente é traduzido nos ribossomos para formar proteínas (tradução)." },
        { id: 38, materia: "biologia", assunto: "Evolução Biológica", dificuldade: "médio", pergunta: "Segundo a teoria da Seleção Natural proposta por Charles Darwin, os indivíduos de uma população que sobrevivem e se reproduzem com maior sucesso são aqueles que:", alternativas: ["Forçam a mudança do próprio DNA por vontade própria", "Apresentam características mais vantajosas para aquele ambiente específico", "Nunca sofrem mutações genéticas", "São sempre os maiores e mais agressivos", "Vivem isolados sem competir por recursos"], correta: 1, explicacao: "A seleção natural favorece os organismos portadores de variações adaptativas que aumentam suas chances de sobrevivência e reprodução no meio." },
        { id: 39, materia: "biologia", assunto: "Ecologia", dificuldade: "fácil", pergunta: "Em uma cadeia alimentar terrestre (Planta → Gafanhoto → Sapo → Cobra), qual organismo ocupa o nível trófico de consumidor primário?", alternativas: ["Planta", "Gafanhoto", "Sapo", "Cobra", "Fungos decompositores"], correta: 1, explicacao: "A planta é o produtor; o gafanhoto, por ser herbívoro e se alimentar diretamente do produtor, é o consumidor primário." },
        { id: 40, materia: "biologia", assunto: "Fisiologia Humana", dificuldade: "médio", pergunta: "No sistema respiratório humano, as trocas gasosas (hematose) entre o ar inspirado e o sangue ocorrem especificamente nos:", alternativas: ["Brônquios principais", "Alvéolos pulmonares", "Anéis da traqueia", "Seios da face", "Músculos intercostais"], correta: 1, explicacao: "Os alvéolos pulmonares são estruturas altamente vascularizadas onde ocorre a difusão do oxigênio para o sangue e do gás carbônico para fora." }
    ]
};
exercicios: [
        // ==========================================
        // MATEMÁTICA (1 original + 4 novas = 5)
        // ==========================================
        { 
            id: 1, 
            materia: "matematica", 
            assunto: "Funções do 1º e 2º Grau", 
            dificuldade: "médio", 
            pergunta: "Qual é a coordenada do vértice da parábola da função f(x) = x² - 4x + 3?", 
            alternativas: ["(2, -1)", "(1, 0)", "(-2, 1)", "(3, 0)", "(2, 1)"], 
            correta: 0, 
            explicacao: "O X do vértice é -b/(2a) = 4/2 = 2. Substituindo na função: f(2) = 4 - 8 + 3 = -1. Logo, (2, -1)." 
        },
        { 
            id: 5, 
            materia: "matematica", 
            assunto: "Razão, Proporção e Regra de Três", 
            dificuldade: "fácil", 
            pergunta: "Uma impressora imprime 120 páginas em 4 minutos. Mantendo o mesmo ritmo, quantas páginas ela imprimirá em 15 minutos?", 
            alternativas: ["360 páginas", "400 páginas", "450 páginas", "480 páginas", "600 páginas"], 
            correta: 2, 
            explicacao: "Por regra de três simples diretamente proporcional: 120 / 4 = 30 páginas por minuto. Em 15 minutos: 30 × 15 = 450 páginas." 
        },
        { 
            id: 6, 
            materia: "matematica", 
            assunto: "Porcentagem e Matemática Financeira", 
            dificuldade: "médio", 
            pergunta: "Um capital de R$ 1.000,00 foi aplicado a juros simples com taxa de 2% ao mês durante 6 meses. Qual o valor total dos juros obtidos ao final desse período?", 
            alternativas: ["R$ 60,00", "R$ 100,00", "R$ 120,00", "R$ 200,00", "R$ 1.120,00"], 
            correta: 2, 
            explicacao: "Pela fórmula de juros simples J = C · i · t: J = 1000 × 0,02 × 6 = R$ 120,00." 
        },
        { 
            id: 7, 
            materia: "matematica", 
            assunto: "Geometria Plana e Espacial", 
            dificuldade: "fácil", 
            pergunta: "Um reservatório cúbico possui arestas internas medindo 3 metros cada. Qual é o volume total desse reservatório em metros cúbicos?", 
            alternativas: ["9 m³", "12 m³", "18 m³", "27 m³", "36 m³"], 
            correta: 3, 
            explicacao: "O volume de um cubo é dado por V = a³. Como a = 3 m, temos V = 3³ = 3 × 3 × 3 = 27 m³." 
        },
        { 
            id: 8, 
            materia: "matematica", 
            assunto: "Probabilidade e Estatística", 
            dificuldade: "fácil", 
            pergunta: "Ao lançar um dado comum de 6 faces não viciado, qual é a probabilidade de obter um número primo na face superior?", 
            alternativas: ["1/6", "1/3", "1/2", "2/3", "5/6"], 
            correta: 2, 
            explicacao: "Os números primos no dado são {2, 3, 5}, ou seja, 3 casos favoráveis de 6 possíveis. A probabilidade é 3/6 = 1/2." 
        },

        // ==========================================
        // PORTUGUÊS (1 original + 4 novas = 5)
        // ==========================================
        { 
            id: 2, 
            materia: "portugues", 
            assunto: "Produção Textual e Redação", 
            dificuldade: "fácil", 
            pergunta: "Em um texto dissertativo-argumentativo, o parágrafo de introdução deve conter essencialmente:", 
            alternativas: ["A conclusão final sem relação com o tema", "A apresentação do tema e a tese defendida", "Apenas dados estatísticos longos", "A citação de um autor estrangeiro obrigatório", "A resolução detalhada da proposta de intervenção"], 
            correta: 1, 
            explicacao: "A introdução tem o papel fundamental de contextualizar o tema e apresentar explicitamente o ponto de vista (tese)." 
        },
        { 
            id: 9, 
            materia: "portugues", 
            assunto: "Interpretação de Textos", 
            dificuldade: "fácil", 
            pergunta: "Ao ler um editorial de jornal, o leitor deve distinguir entre fato e opinião. O que caracteriza a inferência na interpretação textual?", 
            alternativas: ["A cópia literal de um trecho do texto", "A dedução de uma informação implícita a partir de pistas textuais e do contexto", "A contagem de parágrafos e linhas", "A análise exclusiva da classe gramatical dos verbos", "O desconhecimento intencional do gênero textual"], 
            correta: 1, 
            explicacao: "Inferir significa concluir algo que não está escrito explicitamente, utilizando as pistas deixadas pelo autor e o contexto." 
        },
        { 
            id: 10, 
            materia: "portugues", 
            assunto: "Classes Gramaticais", 
            dificuldade: "médio", 
            pergunta: "Na frase 'Estudamos muito, portanto alcançaremos nossos objetivos', a palavra destacada 'portanto' é uma conjunção que expressa ideia de:", 
            alternativas: ["Oposição", "Explicação", "Conclusão", "Alternância", "Adição"], 
            correta: 2, 
            explicacao: "'Portanto' é uma conjunção coordenativa conclusiva, introduzindo uma consequência lógica da oração anterior." 
        },
        { 
            id: 11, 
            materia: "portugues", 
            assunto: "Figuras de Linguagem", 
            dificuldade: "fácil", 
            pergunta: "Na frase 'Já te disse milhões de vezes para organizar seus materiais!', qual figura de linguagem está presente?", 
            alternativas: ["Eufemismo", "Metáfora", "Hipérbole", "Antítese", "Prosopopeia"], 
            correta: 2, 
            explicacao: "A hipérbole consiste no exagero intencional ('milhões de vezes') para dar maior expressividade à ideia." 
        },
        { 
            id: 12, 
            materia: "portugues", 
            assunto: "Literatura Brasileira", 
            dificuldade: "médio", 
            pergunta: "Qual autor brasileiro é o principal expoente do Realismo no Brasil, conhecido pela análise psicológica profunda em obras como 'Dom Casmurro'?", 
            alternativas: ["José de Alencar", "Machado de Assis", "Castro Alves", "Oswald de Andrade", "Graciliano Ramos"], 
            correta: 1, 
            explicacao: "Machado de Assis inaugurou o Realismo brasileiro em 1881 com 'Memórias Póstumas de Brás Cubas' e escreveu 'Dom Casmurro'." 
        },

        // ==========================================
        // HISTÓRIA (1 original + 4 novas = 5)
        // ==========================================
        { 
            id: 3, 
            materia: "historia", 
            assunto: "Guerra Fria", 
            dificuldade: "médio", 
            pergunta: "Qual foi um dos principais marcos do fim simbólico da Guerra Fria?", 
            alternativas: ["A assinatura do Tratado de Versalhes", "A Queda do Muro de Berlim em 1989", "A Crise dos Mísseis em Cuba", "A Guerra do Vietnã", "A criação da ONU"], 
            correta: 1, 
            explicacao: "A Queda do Muro de Berlim em 1989 simbolizou o colapso do bloco soviético e o fim da divisão bipolar." 
        },
        { 
            id: 13, 
            materia: "historia", 
            assunto: "Brasil Colônia", 
            dificuldade: "fácil", 
            pergunta: "Durante o período colonial brasileiro, o chamado 'Pacto Colonial' estabelecia que a colônia deveria:", 
            alternativas: ["Comercializar livremente com qualquer nação europeia", "Manter exclusividade comercial com a metrópole (Portugal)", "Desenvolver indústrias de manufaturados concorrentes", "Abolir imediatamente o trabalho compulsório", "Eleger seus próprios governadores de forma independente"], 
            correta: 1, 
            explicacao: "O Pacto Colonial (exclusivo metropolitano) determinava que o Brasil só podia comprar e vender produtos através de Portugal." 
        },
        { 
            id: 14, 
            materia: "historia", 
            assunto: "Revolução Industrial", 
            dificuldade: "fácil", 
            pergunta: "Em qual país teve início a Primeira Revolução Industrial na segunda metade do século XVIII?", 
            alternativas: ["França", "Alemanha", "Inglaterra", "Estados Unidos", "Itália"], 
            correta: 2, 
            explicacao: "A Inglaterra foi pioneira devido ao acúmulo de capitais, reservas de carvão e ferro, mão de obra disponível e estabilidade política." 
        },
        { 
            id: 15, 
            materia: "historia", 
            assunto: "Primeira e Segunda Guerra Mundial", 
            dificuldade: "médio", 
            pergunta: "Qual evento é considerado o estopim imediato para o início da Primeira Guerra Mundial em 1914?", 
            alternativas: ["A invasão da Polônia pela Alemanha", "O ataque japonês a Pearl Harbor", "O assassinato do arquiduque Francisco Ferdinando em Sarajevo", "A Quebra da Bolsa de Nova York", "A Revolução Russa"], 
            correta: 2, 
            explicacao: "O assassinato do herdeiro do trono austro-húngaro, Francisco Ferdinando, ativou o sistema de alianças militares europeias em 1914." 
        },
        { 
            id: 16, 
            materia: "historia", 
            assunto: "Ditadura Militar no Brasil", 
            dificuldade: "médio", 
            pergunta: "Qual ato institucional decretado em dezembro de 1968 marcou o endurecimento máximo da repressão e da censura durante a Ditadura Militar no Brasil?", 
            alternativas: ["AI-1", "AI-2", "AI-5", "Constituição de 1988", "Lei da Anistia"], 
            correta: 2, 
            explicacao: "O Ato Institucional nº 5 (AI-5) fechou o Congresso Nacional, suspendeu o habeas corpus para crimes políticos e institucionalizou a censura prévia." 
        },

        // ==========================================
        // INGLÊS (1 original + 4 novas = 5)
        // ==========================================
        { 
            id: 4, 
            materia: "ingles", 
            assunto: "Vocabulário e Falsos Cognatos", 
            dificuldade: "fácil", 
            pergunta: "Na língua inglesa, a palavra 'parents' é um clássico falso cognato. Qual é o seu verdadeiro significado em português?", 
            alternativas: ["Parentes", "Pais (pai e mãe)", "Padrastos", "Pessoas idosas", "Amigos da família"], 
            correta: 1, 
            explicacao: "'Parents' significa pai e mãe (pais). Para parentes gerais, utiliza-se 'relatives'." 
        },
        { 
            id: 17, 
            materia: "ingles", 
            assunto: "Interpretação de Textos", 
            dificuldade: "fácil", 
            pergunta: "Qual técnica de leitura em inglês consiste em passar os olhos rapidamente pelo texto apenas para captar a ideia geral ou o tema principal?", 
            alternativas: ["Scanning", "Skimming", "Translation", "Listening", "Spelling"], 
            correta: 1, 
            explicacao: "Skimming é a leitura rápida para compreender o sentido global do texto, enquanto scanning busca dados específicos." 
        },
        { 
            id: 18, 
            materia: "ingles", 
            assunto: "Tempos Verbais", 
            dificuldade: "médio", 
            pergunta: "Assinale a alternativa que completa corretamente a frase no Simple Past: 'She _____ to the library yesterday afternoon.'", 
            alternativas: ["go", "goes", "went", "going", "will go"], 
            correta: 2, 
            explicacao: "'Yesterday' indica passado concluído (Simple Past). O verbo 'go' é irregular e sua forma no passado é 'went'." 
        },
        { 
            id: 19, 
            materia: "ingles", 
            assunto: "Pronomes e Verbos Auxiliares", 
            dificuldade: "fácil", 
            pergunta: "Qual verbo auxiliar completa corretamente a pergunta no Simple Present: '_____ your brother speak English?'", 
            alternativas: ["Do", "Does", "Did", "Are", "Have"], 
            correta: 1, 
            explicacao: "'Your brother' equivale ao pronome 'he' (3ª pessoa do singular), exigindo o auxiliar 'Does' no presente simples." 
        },
        { 
            id: 20, 
            materia: "ingles", 
            assunto: "Modal Verbs", 
            dificuldade: "médio", 
            pergunta: "Na frase 'You look very tired. You should get some rest.', o modal verb 'should' expressa principalmente uma ideia de:", 
            alternativas: ["Proibição severa", "Habilidade física", "Conselho ou recomendação", "Evento no passado", "Permissão formal"], 
            correta: 2, 
            explicacao: "O verbo modal 'should' é utilizado para dar conselhos, sugestões ou recomendações ('você deveria descansar')." 
        },

        // ==========================================
        // FÍSICA (5 novas)
        // ==========================================
        { 
            id: 21, 
            materia: "fisica", 
            assunto: "Cinemática", 
            dificuldade: "fácil", 
            pergunta: "Um automóvel percorre uma distância de 240 km em um intervalo de tempo de 3 horas. Qual foi a sua velocidade escalar média nesse percurso?", 
            alternativas: ["60 km/h", "70 km/h", "80 km/h", "90 km/h", "120 km/h"], 
            correta: 2, 
            explicacao: "Pela fórmula Vm = ΔS / Δt, temos Vm = 240 km / 3 h = 80 km/h." 
        },
        { 
            id: 22, 
            materia: "fisica", 
            assunto: "Leis de Newton", 
            dificuldade: "médio", 
            pergunta: "Sobre um bloco de massa 5 kg atua uma força resultante constante de 20 N. De acordo com a 2ª Lei de Newton, qual é a aceleração adquirida pelo bloco?", 
            alternativas: ["2 m/s²", "4 m/s²", "5 m/s²", "25 m/s²", "100 m/s²"], 
            correta: 1, 
            explicacao: "Pela Segunda Lei de Newton (F = m · a): 20 = 5 · a → a = 20 / 5 = 4 m/s²." 
        },
        { 
            id: 23, 
            materia: "fisica", 
            assunto: "Eletrodinâmica", 
            dificuldade: "médio", 
            pergunta: "Um resistor ôhmico de resistência elétrica igual a 10 Ω é atravessado por uma corrente elétrica de 3 A. Qual é a diferença de potencial (tensão) nos terminais desse resistor?", 
            alternativas: ["3,3 V", "7 V", "13 V", "30 V", "300 V"], 
            correta: 3, 
            explicacao: "Aplicando a Primeira Lei de Ohm (U = R · I): U = 10 Ω × 3 A = 30 V." 
        },
        { 
            id: 24, 
            materia: "fisica", 
            assunto: "Ondulatória", 
            dificuldade: "médio", 
            pergunta: "Uma onda periódica possui frequência de 50 Hz e comprimento de onda igual a 2 metros. Qual é a velocidade de propagação dessa onda?", 
            alternativas: ["25 m/s", "52 m/s", "100 m/s", "150 m/s", "200 m/s"], 
            correta: 2, 
            explicacao: "Pela equação fundamental da ondulatória (v = λ · f): v = 2 m × 50 Hz = 100 m/s." 
        },
        { 
            id: 25, 
            materia: "fisica", 
            assunto: "Óptica", 
            dificuldade: "fácil", 
            pergunta: "Quando um raio de luz passa do ar para a água e sofre alteração em sua velocidade de propagação e direção, ocorre o fenômeno óptico denominado:", 
            alternativas: ["Reflexão difusa", "Refração", "Difração", "Polarização", "Absorção total"], 
            correta: 1, 
            explicacao: "A refração da luz ocorre quando ela atravessa a fronteira entre dois meios transparentes diferentes, alterando sua velocidade." 
        },

        // ==========================================
        // QUÍMICA (5 novas)
        // ==========================================
        { 
            id: 26, 
            materia: "quimica", 
            assunto: "Estrutura Atômica", 
            dificuldade: "fácil", 
            pergunta: "Um átomo eletricamente neutro possui número atômico Z = 17 e número de massa A = 35. Quantos nêutrons existem no núcleo desse átomo?", 
            alternativas: ["17", "18", "35", "52", "19"], 
            correta: 1, 
            explicacao: "O número de massa é a soma de prótons e nêutrons (A = Z + N). Logo, N = 35 - 17 = 18 nêutrons." 
        },
        { 
            id: 27, 
            materia: "quimica", 
            assunto: "Tabela Periódica", 
            dificuldade: "fácil", 
            pergunta: "Na Tabela Periódica atual, os elementos químicos estão organizados em ordem crescente de:", 
            alternativas: ["Massa atômica", "Raio atômico", "Número atômico", "Eletronegatividade", "Ponto de fusão"], 
            correta: 2, 
            explicacao: "A Tabela Periódica moderna organiza os elementos em ordem crescente de número atômico (quantidade de prótons)." 
        },
        { 
            id: 28, 
            materia: "quimica", 
            assunto: "Ligações Químicas", 
            dificuldade: "médio", 
            pergunta: "O cloreto de sódio (NaCl), conhecido como sal de cozinha, é formado pela atração eletrostática entre cátions Na⁺ e ânions Cl⁻. Que tipo de ligação química ocorre nesse composto?", 
            alternativas: ["Ligação covalente apolar", "Ligação metálica", "Ligação iônica", "Ligação de hidrogênio", "Ligação covalente dativa"], 
            correta: 2, 
            explicacao: "A ligação iônica ocorre pela transferência definitiva de elétrons entre um metal (sódio) e um ametal (cloro), formando íons." 
        },
        { 
            id: 29, 
            materia: "quimica", 
            assunto: "Reações Químicas", 
            dificuldade: "fácil", 
            pergunta: "De acordo com a Lei de Lavoisier (Lei da Conservação das Massas), em uma reação química realizada em sistema fechado:", 
            alternativas: ["A massa dos produtos é sempre maior que a dos reagentes", "A soma das massas dos reagentes é igual à soma das massas dos produtos", "Os átomos são destruídos para gerar energia", "Não há rearranjo de átomos", "A massa final depende apenas dos catalisadores"], 
            correta: 1, 
            explicacao: "Segundo Lavoisier, 'na natureza nada se cria, nada se perde, tudo se transforma': a massa total antes e depois da reação permanece constante." 
        },
        { 
            id: 30, 
            materia: "quimica", 
            assunto: "Química Orgânica", 
            dificuldade: "fácil", 
            pergunta: "Uma das principais características do átomo de carbono que permite a enorme variedade de compostos orgânicos é ser tetravalente, ou seja, ele realiza:", 
            alternativas: ["2 ligações químicas", "3 ligações químicas", "4 ligações químicas", "6 ligações químicas", "8 ligações químicas"], 
            correta: 2, 
            explicacao: "Por possuir 4 elétrons na camada de valência, o carbono é tetravalente e realiza 4 ligações covalentes para atingir estabilidade." 
        },

        // ==========================================
        // GEOGRAFIA (5 novas)
        // ==========================================
        { 
            id: 31, 
            materia: "geografia", 
            assunto: "Relevo e Estrutura da Terra", 
            dificuldade: "fácil", 
            pergunta: "Os terremotos e o vulcanismo são fenômenos naturais provocados principalmente pela dinâmica de qual camada da Terra?", 
            alternativas: ["Núcleo interno sólido", "Litosfera, dividida em placas tectônicas", "Troposfera", "Hidrosfera oceânica", "Exosfera"], 
            correta: 1, 
            explicacao: "A litosfera é fragmentada em placas tectônicas que se movimentam sobre a astenosfera, gerando abalos sísmicos e vulcanismo nas bordas." 
        },
        { 
            id: 32, 
            materia: "geografia", 
            assunto: "Clima e Vegetação", 
            dificuldade: "médio", 
            pergunta: "Qual fator geográfico explica o fato de cidades localizadas em grandes altitudes apresentarem temperaturas médias mais baixas do que cidades próximas ao nível do mar na mesma latitude?", 
            alternativas: ["Maritimidade", "Altitude", "Continentalidade", "Correntes marítimas quentes", "Longitude"], 
            correta: 1, 
            explicacao: "Quanto maior a altitude, mais rarefeito é o ar e menor é a retenção de calor, fazendo a temperatura diminuir." 
        },
        { 
            id: 33, 
            materia: "geografia", 
            assunto: "Urbanização", 
            dificuldade: "médio", 
            pergunta: "O processo de urbanização acelerada e sem planejamento adequado nos países em desenvolvimento costuma intensificar qual fenômeno socioespacial?", 
            alternativas: ["Redução das desigualdades sociais", "Macrocefalia urbana e periferização", "Fim do déficit habitacional", "Êxodo urbano generalizado", "Desaparecimento das regiões metropolitanas"], 
            correta: 1, 
            explicacao: "O crescimento urbano desordenado gera macrocefalia urbana (inchaço das cidades), déficit de moradia, favelização e periferização." 
        },
        { 
            id: 34, 
            materia: "geografia", 
            assunto: "Globalização", 
            dificuldade: "fácil", 
            pergunta: "O conceito de 'Aldeia Global', associado à globalização atual, refere-se principalmente:", 
            alternativas: ["Ao retorno da economia agrária de subsistência", "À integração mundial impulsionada pelos avanços nos transportes e telecomunicações", "Ao isolamento cultural entre os continentes", "À extinção do comércio internacional", "Ao fim das redes digitais de informação"], 
            correta: 1, 
            explicacao: "A evolução dos meios de comunicação e transporte encurtou as distâncias relativas, conectando fluxos financeiros, culturais e informacionais." 
        },
        { 
            id: 35, 
            materia: "geografia", 
            assunto: "Problemas Ambientais", 
            dificuldade: "fácil", 
            pergunta: "O conceito de desenvolvimento sustentável propõe:", 
            alternativas: ["Paralisar totalmente qualquer atividade econômica", "Suprir as necessidades da geração atual sem comprometer a capacidade das futuras gerações", "Explorar todos os recursos naturais antes que se esgotem", "Substituir áreas florestais por monoculturas extensivas", "Priorizar apenas o lucro industrial a curto prazo"], 
            correta: 1, 
            explicacao: "Desenvolvimento sustentável busca o equilíbrio entre crescimento econômico, justiça social e preservação ambiental para o futuro." 
        },

        // ==========================================
        // BIOLOGIA (5 novas)
        // ==========================================
        { 
            id: 36, 
            materia: "biologia", 
            assunto: "Citologia", 
            dificuldade: "fácil", 
            pergunta: "Qual organela citoplasmática é responsável pela respiração celular e pela produção da maior parte da energia (ATP) nas células eucarióticas?", 
            alternativas: ["Ribossomo", "Lisossomo", "Mitocôndria", "Complexo Golgiense", "Centríolo"], 
            correta: 2, 
            explicacao: "As mitocôndrias realizam a respiração celular aeróbia, oxidando moléculas orgânicas para gerar energia na forma de ATP." 
        },
        { 
            id: 37, 
            materia: "biologia", 
            assunto: "Genética", 
            dificuldade: "fácil", 
            pergunta: "De acordo com o dogma central da Biologia Molecular, qual é o fluxo normal da informação genética na célula?", 
            alternativas: ["Proteína → RNA → DNA", "DNA → RNA → Proteína", "RNA → DNA → Lipídio", "Lipídio → DNA → Proteína", "DNA → Carboidrato → RNA"], 
            correta: 1, 
            explicacao: "O DNA é transcrito em RNA mensageiro (transcrição), que posteriormente é traduzido nos ribossomos para formar proteínas (tradução)." 
        },
        { 
            id: 38, 
            materia: "biologia", 
            assunto: "Evolução Biológica", 
            dificuldade: "médio", 
            pergunta: "Segundo a teoria da Seleção Natural proposta por Charles Darwin, os indivíduos de uma população que sobrevivem e se reproduzem com maior sucesso são aqueles que:", 
            alternativas: ["Forçam a mudança do próprio DNA por vontade própria", "Apresentam características mais vantajosas para aquele ambiente específico", "Nunca sofrem mutações genéticas", "São sempre os maiores e mais agressivos", "Vivem isolados sem competir por recursos"], 
            correta: 1, 
            explicacao: "A seleção natural favorece os organismos portadores de variações adaptativas que aumentam suas chances de sobrevivência e reprodução no meio." 
        },
        { 
            id: 39, 
            materia: "biologia", 
            assunto: "Ecologia", 
            dificuldade: "fácil", 
            pergunta: "Em uma cadeia alimentar terrestre (Planta → Gafanhoto → Sapo → Cobra), qual organismo ocupa o nível trófico de consumidor primário?", 
            alternativas: ["Planta", "Gafanhoto", "Sapo", "Cobra", "Fungos decompositores"], 
            correta: 1, 
            explicacao: "A planta é o produtor; o gafanhoto, por ser herbívoro e se alimentar diretamente do produtor, é o consumidor primário." 
        },
        { 
            id: 40, 
            materia: "biologia", 
            assunto: "Fisiologia Humana", 
            dificuldade: "médio", 
            pergunta: "No sistema respiratório humano, as trocas gasosas (hematose) entre o ar inspirado e o sangue ocorrem especificamente nos:", 
            alternativas: ["Brônquios principais", "Alvéolos pulmonares", "Anéis da traqueia", "Seios da face", "Músculos intercostais"], 
            correta: 1, 
            explicacao: "Os alvéolos pulmonares são estruturas altamente vascularizadas onde ocorre a difusão do oxigênio para o sangue e do gás carbônico para fora." 
        }
    ]

// ESTADO DA APLICAÇÃO (localStorage)
let state = {
    favorites: JSON.parse(localStorage.getItem('estuda_favorites')) || [],
    completed: JSON.parse(localStorage.getItem('estuda_completed')) || [],
    history: JSON.parse(localStorage.getItem('estuda_history')) || [],
    theme: localStorage.getItem('estuda_theme') || 'light'
};

// INICIALIZAÇÃO
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initSidebar();
    initNavigation();
    initSearch();
    initModalClose();
    renderPage('home');
});

// TEMA CLARO / ESCURO
function initTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    const themeToggleBtn = document.getElementById('themeToggle');
    const topThemeBtn = document.getElementById('topTheme');

    const toggleThemeAction = () => {
        state.theme = state.theme === 'light' ? 'dark' : 'light';
        localStorage.setItem('estuda_theme', state.theme);
        document.documentElement.setAttribute('data-theme', state.theme);
        updateThemeIcons();
    };

    if (themeToggleBtn) themeToggleBtn.addEventListener('click', toggleThemeAction);
    if (topThemeBtn) topThemeBtn.addEventListener('click', toggleThemeAction);
    updateThemeIcons();
}

function updateThemeIcons() {
    const topThemeBtn = document.getElementById('topTheme');
    if (topThemeBtn) {
        topThemeBtn.innerHTML = state.theme === 'dark' ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-regular fa-moon"></i>';
    }
}

// MENU LATERAL E RESPONSIVIDADE
function initSidebar() {
    const sidebar = document.getElementById('sidebar');
    const menuToggle = document.getElementById('menuToggle');

    if (menuToggle && sidebar) {
        menuToggle.addEventListener('click', () => {
            sidebar.classList.toggle('open');
        });
    }
}

// NAVEGAÇÃO ENTRE PÁGINAS
function initNavigation() {
    const navItems = document.querySelectorAll('.navigation .nav-item, [data-page="home"].brand');
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const page = item.getAttribute('data-page');
            if (!page) return;

            document.querySelectorAll('.navigation .nav-item').forEach(nav => nav.classList.remove('active'));
            const matchingNav = document.querySelector(`.navigation .nav-item[data-page="${page}"]`);
            if (matchingNav) matchingNav.classList.add('active');

            renderPage(page);

            const sidebar = document.getElementById('sidebar');
            if (sidebar) sidebar.classList.remove('open');
        });
    });
}

function renderPage(page, param = null) {
    const container = document.getElementById('pageContent');
    const breadcrumb = document.getElementById('breadcrumb');
    if (!container) return;

    container.innerHTML = '';
    let breadcrumbText = 'Início';

    switch(page) {
        case 'home':
            container.innerHTML = renderHome();
            breadcrumbText = 'Início';
            break;
        case 'subjects':
            container.innerHTML = renderSubjects();
            breadcrumbText = 'Matérias';
            break;
        case 'subject-detail':
            container.innerHTML = renderSubjectDetail(param);
            initDetailActions(param);
            breadcrumbText = 'Detalhes da Matéria';
            break;
        case 'exercises':
            container.innerHTML = renderExercises();
            initExerciseLogic();
            breadcrumbText = 'Exercícios';
            break;
        case 'favorites':
            container.innerHTML = renderFavorites();
            initFavoriteActions();
            breadcrumbText = 'Favoritos';
            break;
        case 'progress':
            container.innerHTML = renderProgress();
            breadcrumbText = 'Meu Progresso';
            break;
        case 'about':
            container.innerHTML = renderAbout();
            breadcrumbText = 'Sobre';
            break;
        default:
            container.innerHTML = '<h2>Página não encontrada</h2>';
            breadcrumbText = 'Erro';
    }

    if (breadcrumb) breadcrumb.textContent = breadcrumbText;
}

// RENDERIZAÇÃO DA HOME
function renderHome() {
    return `
        <div class="welcome-banner">
            <h1 style="font-size: 1.8rem; margin-bottom: 10px;">Seu estudo em um só lugar</h1>
            <p style="opacity: 0.9; margin-bottom: 20px;">Prepare-se para o ENEM e vestibulares com teoria completa e questões comentadas.</p>
            <button class="btn-primary" onclick="renderPage('exercises')" style="background: #fff; color: #1e3a8a;">Praticar Agora</button>
        </div>

        <h2 style="font-size: 1.3rem; margin-bottom: 15px;">Matérias em Destaque</h2>
        <div class="grid-cards">
            ${database.materias.slice(0, 4).map(m => `
                <div class="card" onclick="renderPage('subject-detail', '${m.id}')">
                    <i class="fa-solid ${m.icone}" style="font-size: 1.8rem; color: var(--primary-vibrant); margin-bottom: 10px;"></i>
                    <h3 style="font-size: 1.1rem; margin-bottom: 5px;">${m.nome}</h3>
                    <p style="font-size: 0.85rem; color: var(--text-muted);">${m.desc}</p>
                </div>
            `).join('')}
        </div>
    `;
}

// MATÉRIAS
function renderSubjects() {
    return `
        <h2 style="font-size: 1.3rem; margin-bottom: 15px;">Todas as Matérias</h2>
        <div class="grid-cards">
            ${database.materias.map(m => `
                <div class="card" onclick="renderPage('subject-detail', '${m.id}')">
                    <i class="fa-solid ${m.icone}" style="font-size: 1.8rem; color: var(--primary-vibrant); margin-bottom: 10px;"></i>
                    <h3 style="font-size: 1.1rem; margin-bottom: 5px;">${m.nome}</h3>
                    <p style="font-size: 0.85rem; color: var(--text-muted);">${m.desc}</p>
                </div>
            `).join('')}
        </div>
    `;
}

// DETALHES DA MATÉRIA
function renderSubjectDetail(materiaId) {
    const materia = database.materias.find(m => m.id === materiaId);
    if (!materia) return '<p>Matéria não encontrada.</p>';

    return `
        <button class="icon-button" onclick="renderPage('subjects')" style="margin-bottom: 20px; width: auto; padding: 0 15px; gap: 8px;"><i class="fa-solid fa-arrow-left"></i> Voltar</button>
        <h2 style="margin-bottom: 15px;"><i class="fa-solid ${materia.icone}"></i> ${materia.nome}</h2>
        <p style="color: var(--text-muted); margin-bottom: 25px;">${materia.desc}</p>

        <h3 style="margin-bottom: 15px;">Assuntos Disponíveis</h3>
        <div style="display: flex; flex-direction: column; gap: 15px;">
            ${materia.assuntos.map(a => {
                const isFav = state.favorites.includes(a.id);
                const isComp = state.completed.includes(a.id);
                return `
                    <div style="background: var(--bg-card); border: 1px solid var(--border); padding: 20px; border-radius: 10px; display: flex; justify-content: space-between; align-items: center; box-shadow: var(--shadow);">
                        <div>
                            <h4 style="margin-bottom: 5px;">${a.titulo}</h4>
                            <p style="font-size: 0.85rem; color: var(--text-muted);">${a.resumo}</p>
                        </div>
                        <div style="display: flex; gap: 12px; align-items: center;">
                            <button class="icon-button fav-btn" data-id="${a.id}" title="Favoritar" style="color: ${isFav ? '#ef4444' : 'var(--text-muted)'};">
                                <i class="fa-${isFav ? 'solid' : 'regular'} fa-heart"></i>
                            </button>
                            <button class="btn-primary" onclick="openContentModal('${materia.id}', '${a.id}')">Estudar</button>
                            <button class="icon-button complete-btn" data-id="${a.id}" title="Marcar como estudado" style="color: ${isComp ? '#10b981' : 'var(--text-muted)'};">
                                <i class="fa-solid fa-check-circle"></i>
                            </button>
                        </div>
                    </div>
                `;
            }).join('')}
        </div>
    `;
}

function initDetailActions(materiaId) {
    document.querySelectorAll('.fav-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleFavorite(btn.getAttribute('data-id'));
            renderPage('subject-detail', materiaId);
        });
    });
    document.querySelectorAll('.complete-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleComplete(btn.getAttribute('data-id'));
            renderPage('subject-detail', materiaId);
        });
    });
}

// MODAL DE CONTEÚDO
function openContentModal(materiaId, assuntoId) {
    const materia = database.materias.find(m => m.id === materiaId);
    const assunto = materia.assuntos.find(a => a.id === assuntoId);
    if (!materia || !assunto) return;

    const modal = document.getElementById('contentModal');
    const modalBody = document.getElementById('modalBody');

    
modalBody.innerHTML = `
    <span style="font-size: 0.8rem; color: var(--primary-vibrant); font-weight: bold; text-transform: uppercase;">
        ${materia.nome}
    </span>

    <h2 style="margin: 8px 0 15px 0;">${assunto.titulo}</h2>

    <hr style="border: 0; border-top: 1px solid var(--border); margin-bottom: 15px;">

    <h4 style="margin-bottom: 8px;">Resumo Teórico</h4>

    <p style="margin-bottom: 20px; line-height: 1.6; color: var(--text-main);">
        ${assunto.conteudo}
    </p>

    ${assunto.imagem ? `
        <div style="margin: 20px 0; text-align: center;">
            <img
                src="${assunto.imagem}"
                alt="${assunto.titulo}"
                style="
                    width: 100%;
                    max-width: 650px;
                    height: auto;
                    border-radius: 10px;
                    object-fit: contain;
                    display: block;
                    margin: 0 auto;
                "
            >
        </div>
    ` : ''}

    <h4 style="margin-bottom: 8px;">Fórmulas e Conceitos Chave</h4>

    <div style="background: var(--bg-main); padding: 15px; border-radius: 8px; border-left: 4px solid var(--primary-vibrant); font-family: monospace;">
        ${assunto.formulas}
    </div>
`;


    modal.classList.remove('hidden');
}

function initModalClose() {
    const modal = document.getElementById('contentModal');
    const closeBtn = document.getElementById('closeModal');

    if (closeBtn) {
        closeBtn.addEventListener('click', () => modal.classList.add('hidden'));
    }
    window.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.add('hidden');
    });
}

// EXERCÍCIOS
function renderExercises() {
    return `
        <h2 style="margin-bottom: 20px;">Treinamento de Questões (ENEM & Vestibulares)</h2>
        <div style="display: flex; flex-direction: column; gap: 20px;">
            ${database.exercicios.map((ex, index) => `
                <div class="exercise-container" data-id="${ex.id}" data-correta="${ex.correta}">
                    <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 10px;">Questão ${index + 1} | Matéria: <b>${ex.materia.toUpperCase()}</b> | Dificuldade: <b>${ex.dificuldade}</b></p>
                    <p style="font-weight: 500; margin-bottom: 15px;">${ex.pergunta}</p>
                    <div style="display: flex; flex-direction: column; gap: 8px;">
                        ${ex.alternativas.map((alt, i) => `
                            <button class="alt-btn" data-index="${i}">${String.fromCharCode(65 + i)}) ${alt}</button>
                        `).join('')}
                    </div>
                    <div class="feedback" style="margin-top: 15px; padding: 12px; border-radius: 8px; display: none;"></div>
                </div>
            `).join('')}
        </div>
    `;
}

function initExerciseLogic() {
    document.querySelectorAll('.exercise-container').forEach(container => {
        const altBtns = container.querySelectorAll('.alt-btn');
        const corretaIndex = parseInt(container.getAttribute('data-correta'));
        const feedback = container.querySelector('.feedback');
        const exId = container.getAttribute('data-id');

        altBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const selected = parseInt(btn.getAttribute('data-index'));
                altBtns.forEach(b => b.disabled = true);

                if (selected === corretaIndex) {
                    btn.style.background = '#d1fae5';
                    btn.style.borderColor = '#10b981';
                    btn.style.color = '#065f46';
                    feedback.style.background = '#d1fae5';
                    feedback.style.color = '#065f46';
                    feedback.innerHTML = `<b>Correto!</b> ${database.exercicios.find(e => e.id == exId).explicacao}`;
                } else {
                    btn.style.background = '#fee2e2';
                    btn.style.borderColor = '#ef4444';
                    btn.style.color = '#991b1b';
                    altBtns[corretaIndex].style.background = '#d1fae5';
                    altBtns[corretaIndex].style.color = '#065f46';
                    feedback.style.background = '#fee2e2';
                    feedback.style.color = '#991b1b';
                    feedback.innerHTML = `<b>Incorreto.</b> ${database.exercicios.find(e => e.id == exId).explicacao}`;
                }
                feedback.style.display = 'block';

                state.history.push({ id: exId, acertou: selected === corretaIndex });
                localStorage.setItem('estuda_history', JSON.stringify(state.history));
            });
        });
    });
}

// FAVORITOS
function renderFavorites() {
    const favs = [];
    database.materias.forEach(m => {
        m.assuntos.forEach(a => {
            if (state.favorites.includes(a.id)) favs.push({ ...a, materia: m.nome, materiaId: m.id });
        });
    });

    if (favs.length === 0) {
        return `<h2>Favoritos</h2><p style="color: var(--text-muted); margin-top: 10px;">Nenhum conteúdo favoritado ainda. Explore as matérias e clique no coração!</p>`;
    }

    return `
        <h2 style="margin-bottom: 15px;">Seus Conteúdos Favoritos</h2>
        <div style="display: flex; flex-direction: column; gap: 15px;">
            ${favs.map(a => `
                <div style="background: var(--bg-card); border: 1px solid var(--border); padding: 20px; border-radius: 10px; display: flex; justify-content: space-between; align-items: center; box-shadow: var(--shadow);">
                    <div>
                        <span style="font-size: 0.75rem; color: var(--primary-vibrant); font-weight: bold;">${a.materia}</span>
                        <h4 style="margin: 5px 0;">${a.titulo}</h4>
                        <p style="font-size: 0.85rem; color: var(--text-muted);">${a.resumo}</p>
                    </div>
                    <div style="display: flex; gap: 10px; align-items: center;">
                        <button class="btn-primary" onclick="openContentModal('${a.materiaId}', '${a.id}')">Estudar</button>
                        <button class="icon-button" onclick="toggleFavorite('${a.id}'); renderPage('favorites');" style="color: #ef4444;"><i class="fa-solid fa-heart"></i></button>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function initFavoriteActions() {}

// PROGRESSO
function renderProgress() {
    const total = state.history.length;
    const acertos = state.history.filter(h => h.acertou).length;
    const taxa = total > 0 ? Math.round((acertos / total) * 100) : 0;

    return `
        <h2 style="margin-bottom: 20px;">Meu Progresso nos Estudos</h2>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 15px;">
            <div style="background: var(--bg-card); border: 1px solid var(--border); padding: 20px; border-radius: 10px; box-shadow: var(--shadow);">
                <h3 style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 5px;">Questões Respondidas</h3>
                <p style="font-size: 1.8rem; font-weight: bold; color: var(--primary-vibrant);">${total}</p>
            </div>
            <div style="background: var(--bg-card); border: 1px solid var(--border); padding: 20px; border-radius: 10px; box-shadow: var(--shadow);">
                <h3 style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 5px;">Taxa de Acertos</h3>
                <p style="font-size: 1.8rem; font-weight: bold; color: #10b981;">${taxa}%</p>
            </div>
            <div style="background: var(--bg-card); border: 1px solid var(--border); padding: 20px; border-radius: 10px; box-shadow: var(--shadow);">
                <h3 style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 5px;">Assuntos Concluídos</h3>
                <p style="font-size: 1.8rem; font-weight: bold; color: var(--primary-vibrant);">${state.completed.length}</p>
            </div>
        </div>
    `;
}

// SOBRE
function renderAbout() {
    return `
        <div class="welcome-banner" style="margin-bottom: 20px;">
            <h1 style="font-size: 1.6rem; margin-bottom: 10px;">Sobre o Estuda+</h1>
            <p style="opacity: 0.9; line-height: 1.6;">Plataforma educacional de alta performance desenvolvida para revolucionar a preparação de estudantes para o ENEM e vestibulares de todo o Brasil.</p>
        </div>
    `;
}

// UTILITÁRIOS (LOCALSTORAGE)
function toggleFavorite(id) {
    const idx = state.favorites.indexOf(id);
    if (idx > -1) state.favorites.splice(idx, 1);
    else state.favorites.push(id);
    localStorage.setItem('estuda_favorites', JSON.stringify(state.favorites));
}

function toggleComplete(id) {
    const idx = state.completed.indexOf(id);
    if (idx > -1) state.completed.splice(idx, 1);
    else state.completed.push(id);
    localStorage.setItem('estuda_completed', JSON.stringify(state.completed));
}

// BUSCA DINÂMICA
function initSearch() {
    const input = document.getElementById('globalSearch');
    const resultsBox = document.getElementById('searchResults');
    if (!input || !resultsBox) return;

    input.addEventListener('input', (e) => {
        const q = e.target.value.toLowerCase().trim();
        if (!q) {
            resultsBox.style.display = 'none';
            resultsBox.innerHTML = '';
            return;
        }

        let res = [];
        database.materias.forEach(m => {
            if (m.nome.toLowerCase().includes(q)) {
                res.push({ title: m.nome, type: 'Matéria', action: () => renderPage('subject-detail', m.id) });
            }
            m.assuntos.forEach(a => {
                if (a.titulo.toLowerCase().includes(q) || a.resumo.toLowerCase().includes(q)) {
                    res.push({ title: a.titulo, type: 'Assunto', subtitle: m.nome, action: () => openContentModal(m.id, a.id) });
                }
            });
        });

        if (res.length === 0) {
            resultsBox.innerHTML = `<div style="padding: 12px; font-size: 0.85rem; color: var(--text-muted);">Nenhum resultado encontrado.</div>`;
        } else {
            resultsBox.innerHTML = res.map((r, i) => `
                <div class="search-item" data-idx="${i}" style="padding: 12px; border-bottom: 1px solid var(--border); cursor: pointer; font-size: 0.85rem;">
                    <strong>[${r.type}]</strong> ${r.title} ${r.subtitle ? `<span style="color:var(--text-muted)">(${r.subtitle})</span>` : ''}
                </div>
            `).join('');

            resultsBox.querySelectorAll('.search-item').forEach((item, i) => {
                item.addEventListener('click', () => {
                    res[i].action();
                    resultsBox.style.display = 'none';
                    input.value = '';
                });
            });
        }
        resultsBox.style.display = 'block';
    });

    document.addEventListener('click', (e) => {
        if (!input.contains(e.target) && !resultsBox.contains(e.target)) {
            resultsBox.style.display = 'none';
        }
    });
}