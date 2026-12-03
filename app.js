// Base inicial com exemplos dos 3 baralhos (pronta para você expandir com todas as cartas!)
const CARDS_DATA = [
  // TAROT
  // ARCANOS MAIORES DO TAROT (0 a XXI)
  {
    id: "tarot-0",
    deck: "Tarot",
    category: "Arcanos Maiores • Ar",
    name: "0. O Louco (The Fool)",
    keywords: "Novos começos, salto de fé, liberdade, espontaneidade, abertura.",
    shadow: "Imprudência, falta de planejamento, ingenuidade excessiva.",
    reflection: "Onde a vida pede confiança para dar o primeiro passo sem ter todas as respostas?"
  },
  {
    id: "tarot-1",
    deck: "Tarot",
    category: "Arcanos Maiores • Ar",
    name: "I. O Mago (The Magician)",
    keywords: "Iniciativa, habilidade, foco, manifestação, recursos disponíveis.",
    shadow: "Manipulação, dispersão, insegurança sobre a própria capacidade.",
    reflection: "Quais ferramentas eu já tenho em mãos agora para começar o que desejo?"
  },
  {
    id: "tarot-2",
    deck: "Tarot",
    category: "Arcanos Maiores • Água",
    name: "II. A Sacerdotisa (The High Priestess)",
    keywords: "Intuição, silêncio, mistério, sabedoria interior, observação.",
    shadow: "Segredos, bloqueio intuitivo, passividade diante de escolhas.",
    reflection: "O que minha intuição está tentando me mostrar antes de eu agir?"
  },
  {
    id: "tarot-3",
    deck: "Tarot",
    category: "Arcanos Maiores • Terra",
    name: "III. A Imperatriz (The Empress)",
    keywords: "Fertilidade criativa, abundância, acolhimento, sensibilidade, cuidado.",
    shadow: "Excesso de zelo, sufocamento, estagnação ou negligência consigo mesma.",
    reflection: "Como posso nutrir meus projetos e o meu corpo com mais gentileza?"
  },
  {
    id: "tarot-4",
    deck: "Tarot",
    category: "Arcanos Maiores • Fogo",
    name: "IV. O Imperador (The Emperor)",
    keywords: "Estrutura, limites, liderança, estabilidade, disciplina, autoridade.",
    shadow: "Rigidez, controle excessivo, teimosia ou falta de estrutura.",
    reflection: "Que limites saudáveis ou rotinas trazem mais firmeza para mim hoje?"
  },
  {
    id: "tarot-5",
    deck: "Tarot",
    category: "Arcanos Maiores • Terra",
    name: "V. O Hierofante (The Hierophant)",
    keywords: "Tradição, estudo, orientação, princípios, pertencimento, ensino.",
    shadow: "Dogmatismo, conformismo cego, apego a regras que já não servem.",
    reflection: "Quais ensinamentos ou valores realmente fazem sentido para a minha jornada?"
  },
  {
    id: "tarot-6",
    deck: "Tarot",
    category: "Arcanos Maiores • Ar",
    name: "VI. Os Enamorados (The Lovers)",
    keywords: "Escolha do coração, conexão profunda, alinhamento de valores, união.",
    shadow: "Indecisão, conflito interno, dependência afetiva ou desalinhamento.",
    reflection: "Qual escolha está mais alinhada com o que eu amo e valorizo de verdade?"
  },
  {
    id: "tarot-7",
    deck: "Tarot",
    category: "Arcanos Maiores • Água",
    name: "VII. O Carro (The Chariot)",
    keywords: "Direcionamento, determinação, avanço, vitória pelo foco, impulso.",
    shadow: "Falta de rumo, pressa descontrolada, puxar direções opostas.",
    reflection: "Estou conduzindo o rumo com foco ou sendo arrastada pela urgência?"
  },
  {
    id: "tarot-8",
    deck: "Tarot",
    category: "Arcanos Maiores • Fogo",
    name: "VIII. A Força (Strength)",
    keywords: "Coragem serena, paciência, domínio emocional, compaixão, firmeza.",
    shadow: "Reprimir emoções, insegurança, impaciência ou perda de confiança.",
    reflection: "Como lidar com essa situação com firmeza suave em vez de força bruta?"
  },
  {
    id: "tarot-9",
    deck: "Tarot",
    category: "Arcanos Maiores • Terra",
    name: "IX. O Eremita (The Hermit)",
    keywords: "Recolhimento, introspecção, busca interior, prudência, clareza própria.",
    shadow: "Isolamento excessivo, solidão, recusa em pedir ou aceitar ajuda.",
    reflection: "Do que eu preciso me afastar temporariamente para ouvir a minha própria voz?"
  },
  {
    id: "tarot-10",
    deck: "Tarot",
    category: "Arcanos Maiores • Fogo",
    name: "X. A Roda da Fortuna (Wheel of Fortune)",
    keywords: "Ciclos, mudança de fase, movimento, oportunidade, imprevisibilidade.",
    shadow: "Resistência às mudanças, sensação de estar à mercê do acaso.",
    reflection: "Que ciclo está virando agora e como posso me adaptar ao movimento?"
  },
  {
    id: "tarot-11",
    deck: "Tarot",
    category: "Arcanos Maiores • Ar",
    name: "XI. A Justiça (Justice)",
    keywords: "Equilíbrio, verdade, responsabilidade, clareza, causa e efeito.",
    shadow: "Julgamento duro demais, desequilíbrio, evitar assumir consequências.",
    reflection: "Onde preciso de mais honestidade, equilíbrio ou responsabilidade na situação?"
  },
  {
    id: "tarot-12",
    deck: "Tarot",
    category: "Arcanos Maiores • Água",
    name: "XII. O Enforcado (The Hanged Man)",
    keywords: "Pausa, nova perspectiva, entrega, suspensão, olhar por outro ângulo.",
    shadow: "Estagnação, vitimismo, adiar decisões por medo de soltar o controle.",
    reflection: "O que só consigo enxergar se eu parar de tentar forçar uma solução agora?"
  },
  {
    id: "tarot-13",
    deck: "Tarot",
    category: "Arcanos Maiores • Água",
    name: "XIII. A Morte (Death)",
    keywords: "Encerramento de ciclo, transformação profunda, desapego, renovação.",
    shadow: "Apego ao que já terminou, medo de transições necessárias.",
    reflection: "O que precisa ser encerrado para que algo novo possa nascer?"
  },
  {
    id: "tarot-14",
    deck: "Tarot",
    category: "Arcanos Maiores • Fogo",
    name: "XIV. A Temperança (Temperance)",
    keywords: "Moderação, síntese, harmonia, paciência, cura gradual, equilíbrio.",
    shadow: "Extremos, ansiedade, falta de medida ou pressa.",
    reflection: "Qual é o ponto de equilíbrio entre dois extremos que estou vivendo?"
  },
  {
    id: "tarot-15",
    deck: "Tarot",
    category: "Arcanos Maiores • Terra",
    name: "XV. O Diabo (The Devil)",
    keywords: "Desejo intenso, sombra, apegos, padrões compulsivos, materialidade.",
    shadow: "Prisão a hábitos, dependências, culpa, ilusão de falta de saída.",
    reflection: "Quais correntes são reais e quais eu estou mantendo por apego ou medo?"
  },
  {
    id: "tarot-16",
    deck: "Tarot",
    category: "Arcanos Maiores • Fogo",
    name: "XVI. A Torre (The Tower)",
    keywords: "Ruptura súbita, revelação, queda de estruturas frágeis, libertação.",
    shadow: "Resistir ao inevitável, criar crises desnecessárias, choque prolongado.",
    reflection: "Que estrutura ou ilusão precisava cair para abrir espaço ao real?"
  },
  {
    id: "tarot-17",
    deck: "Tarot",
    category: "Arcanos Maiores • Ar",
    name: "XVII. A Estrela (The Star)",
    keywords: "Esperança, inspiração, serenidade, renovação, fé no caminho futuro.",
    shadow: "Desânimo, descrença, desconexão com os próprios sonhos.",
    reflection: "O que ainda me inspira e mantém minha esperança acesa mesmo nos dias difíceis?"
  },
  {
    id: "tarot-18",
    deck: "Tarot",
    category: "Arcanos Maiores • Água",
    name: "XVIII. A Lua (The Moon)",
    keywords: "Subconsciente, sonhos, ambiguidade, intuição profunda, travessia.",
    shadow: "Medo difuso, confusão, projeções ou autoengano.",
    reflection: "O que está oculto nas sombras e merece ser acolhido sem pânico?"
  },
  {
    id: "tarot-19",
    deck: "Tarot",
    category: "Arcanos Maiores • Fogo",
    name: "XIX. O Sol (The Sun)",
    keywords: "Clareza, vitalidade, alegria, sucesso, autenticidade, confiança.",
    shadow: "Excesso de exposição, vaidade ou exigir brilho constante sem pausa.",
    reflection: "Onde há clareza, alegria e vida fluindo naturalmente agora?"
  },
  {
    id: "tarot-20",
    deck: "Tarot",
    category: "Arcanos Maiores • Fogo",
    name: "XX. O Julgamento (Judgement)",
    keywords: "Chamado, despertar, avaliação, perdão, renascimento consciente.",
    shadow: "Autocrítica severa, ignorar um chamado claro, adiar um acerto de contas.",
    reflection: "Qual chamado interno eu estou pronta para responder com mais consciência?"
  },
  {
    id: "tarot-21",
    deck: "Tarot",
    category: "Arcanos Maiores • Terra",
    name: "XXI. O Mundo (The World)",
    keywords: "Conclusão, integração, plenitude, fechamento de ciclo, realização.",
    shadow: "Deixar um ciclo incompleto, medo de encerrar ou de iniciar a próxima etapa.",
    reflection: "O que eu integrei e concluí neste ciclo que merece ser reconhecido?"
  },
  // ARCANOS MENORES • PAUS (FOGO)
  {
    id: "tarot-paus-as",
    deck: "Tarot",
    category: "Arcanos Menores • Paus (Fogo)",
    name: "Ás de Paus",
    keywords: "Centelha inicial, inspiração, coragem, novo impulso criativo, energia vital.",
    shadow: "Empreitada sem continuidade, pressa, faísca que apaga rápido.",
    reflection: "Qual ideia ou desejo está pedindo para ser aceso agora?"
  },
  {
    id: "tarot-paus-2",
    deck: "Tarot",
    category: "Arcanos Menores • Paus (Fogo)",
    name: "2 de Paus",
    keywords: "Planejamento, visão de futuro, escolha de rota, expandir horizontes.",
    shadow: "Medo de sair do lugar, ficar só no planejamento sem agir.",
    reflection: "Que território novo eu estou avaliando antes de dar o próximo passo?"
  },
  {
    id: "tarot-paus-3",
    deck: "Tarot",
    category: "Arcanos Menores • Paus (Fogo)",
    name: "3 de Paus",
    keywords: "Expansão, primeiros resultados, visão ampla, cooperação, avanço.",
    shadow: "Ansiedade pela espera, frustração com o ritmo das coisas.",
    reflection: "O que já começou a ganhar tração e pede visão de longo prazo?"
  },
  {
    id: "tarot-paus-4",
    deck: "Tarot",
    category: "Arcanos Menores • Paus (Fogo)",
    name: "4 de Paus",
    keywords: "Celebração, base firme, acolhimento, harmonia, marco conquistado.",
    shadow: "Acomodação precoce, sensação de instabilidade no lar ou grupo.",
    reflection: "Qual conquista ou espaço seguro vale a pena celebrar hoje?"
  },
  {
    id: "tarot-paus-5",
    deck: "Tarot",
    category: "Arcanos Menores • Paus (Fogo)",
    name: "5 de Paus",
    keywords: "Atrito criativo, debate, disputa saudável, teste de forças, energia em movimento.",
    shadow: "Briga de ego, confusão desnecessária, desgaste por competição.",
    reflection: "Esse conflito está me ajudando a afiar ideias ou só gastando energia?"
  },
  {
    id: "tarot-paus-6",
    deck: "Tarot",
    category: "Arcanos Menores • Paus (Fogo)",
    name: "6 de Paus",
    keywords: "Reconhecimento, avanço visível, vitória, confiança, destaque.",
    shadow: "Vaidade, depender demais de aplausos, soberba.",
    reflection: "Onde meu esforço está sendo reconhecido e como recebo isso com humildade?"
  },
  {
    id: "tarot-paus-7",
    deck: "Tarot",
    category: "Arcanos Menores • Paus (Fogo)",
    name: "7 de Paus",
    keywords: "Defesa de posição, firmeza, persistência, sustentar o próprio espaço.",
    shadow: "Esgotamento defensivo, ver ameaça em tudo, teimosia.",
    reflection: "Qual postura ou limite eu preciso defender com firmeza agora?"
  },
  {
    id: "tarot-paus-8",
    deck: "Tarot",
    category: "Arcanos Menores • Paus (Fogo)",
    name: "8 de Paus",
    keywords: "Rapidez, fluxo acelerado, notícias, movimento direto, alinhamento.",
    shadow: "Correria sem foco, atropelo de etapas, mensagens atravessadas.",
    reflection: "O que está ganhando velocidade e exige resposta rápida da minha parte?"
  },
  {
    id: "tarot-paus-9",
    deck: "Tarot",
    category: "Arcanos Menores • Paus (Fogo)",
    name: "9 de Paus",
    keywords: "Resiliência, última resistência, cautela, experiência acumulada.",
    shadow: "Exaustão, exagero na guarda, desconfiança cansada.",
    reflection: "O que já me fortaleceu até aqui e onde posso baixar um pouco a guarda?"
  },
  {
    id: "tarot-paus-10",
    deck: "Tarot",
    category: "Arcanos Menores • Paus (Fogo)",
    name: "10 de Paus",
    keywords: "Sobrecarga, assumir responsabilidades demais, reta final pesada.",
    shadow: "Carregar o que não é seu, dificuldade de delegar ou soltar.",
    reflection: "Qual peso eu peguei para mim que não preciso continuar carregando?"
  },
  {
    id: "tarot-paus-pajem",
    deck: "Tarot",
    category: "Arcanos Menores • Paus (Fogo)",
    name: "Pajem de Paus",
    keywords: "Curiosidade, entusiasmo, vontade de experimentar, faísca criativa.",
    shadow: "Impulsividade, falta de constância, começar mil coisas.",
    reflection: "O que está despertando minha curiosidade como se fosse a primeira vez?"
  },
  {
    id: "tarot-paus-cavaleiro",
    deck: "Tarot",
    category: "Arcanos Menores • Paus (Fogo)",
    name: "Cavaleiro de Paus",
    keywords: "Ação rápida, paixão, aventura, coragem de avançar, movimento.",
    shadow: "Imprudência, impaciência, queimar etapas sem olhar o caminho.",
    reflection: "Estou avançando com coragem ou apenas correndo sem freio?"
  },
  {
    id: "tarot-paus-rainha",
    deck: "Tarot",
    category: "Arcanos Menores • Paus (Fogo)",
    name: "Rainha de Paus",
    keywords: "Magnetismo, autoconfiança, calor humano, criatividade autônoma.",
    shadow: "Ciúmes, autoritarismo emocional, exigir atenção o tempo todo.",
    reflection: "Como posso ocupar meu espaço com confiança e calor genuíno?"
  },
  {
    id: "tarot-paus-rei",
    deck: "Tarot",
    category: "Arcanos Menores • Paus (Fogo)",
    name: "Rei de Paus",
    keywords: "Liderança visionária, iniciativa madura, direção, empreendimento.",
    shadow: "Mandarismo, impaciência com quem vai devagar, rigidez.",
    reflection: "Como conduzir esse projeto ou decisão com visão e responsabilidade?"
  },
  // ARCANOS MENORES • COPAS (ÁGUA)
  {
    id: "tarot-copas-as",
    deck: "Tarot",
    category: "Arcanos Menores • Copas (Água)",
    name: "Ás de Copas",
    keywords: "Abertura emocional, amor, intuição pura, transbordamento afetivo, início sensível.",
    shadow: "Bloqueio afetivo, carência, transbordar sem limite ou evitar sentir.",
    reflection: "Onde o meu coração está se abrindo ou pedindo renovação afetiva agora?"
  },
  {
    id: "tarot-copas-2",
    deck: "Tarot",
    category: "Arcanos Menores • Copas (Água)",
    name: "2 de Copas",
    keywords: "Conexão mútua, parceria, sintonia, reciprocidade, encontro verdadeiro.",
    shadow: "Desequilíbrio na troca, idealização, mal-entendido afetivo.",
    reflection: "Qual vínculo ou relação pede reciprocidade e escuta honesta neste momento?"
  },
  {
    id: "tarot-copas-3",
    deck: "Tarot",
    category: "Arcanos Menores • Copas (Água)",
    name: "3 de Copas",
    keywords: "Amizade, celebração, comunidade, alegria compartilhada, acolhimento.",
    shadow: "Excesso, superficialidade, sentir-se deslocada ou depender de aprovação do grupo.",
    reflection: "Quem celebra comigo de forma genuína e onde posso nutrir minha rede afetiva?"
  },
  {
    id: "tarot-copas-4",
    deck: "Tarot",
    category: "Arcanos Menores • Copas (Água)",
    name: "4 de Copas",
    keywords: "Apatia, introspecção, tédio, não notar o que está sendo oferecido, pausa emocional.",
    shadow: "Fechamento para novas chances, ingratidão inconsciente, estagnação.",
    reflection: "O que está bem na minha frente que eu estou ignorando por foco no que falta?"
  },
  {
    id: "tarot-copas-5",
    deck: "Tarot",
    category: "Arcanos Menores • Copas (Água)",
    name: "5 de Copas",
    keywords: "Luto, frustração, foco na perda, tristeza, aprendizado pela dor.",
    shadow: "Ruminar o que não deu certo e ignorar o que ainda ficou de pé.",
    reflection: "O que realmente se perdeu e o que ainda permanece disponível para mim?"
  },
  {
    id: "tarot-copas-6",
    deck: "Tarot",
    category: "Arcanos Menores • Copas (Água)",
    name: "6 de Copas",
    keywords: "Memória",
  },
  // ARCANOS MENORES • ESPADAS (AR)
  {
    id: "tarot-espadas-as",
    deck: "Tarot",
    category: "Arcanos Menores • Espadas (Ar)",
    name: "Ás de Espadas",
    keywords: "Clareza mental, verdade, decisão firme, insight cortante, nova ideia.",
    shadow: "Frieza excessiva, palavras que ferem, rigidez intelectual.",
    reflection: "Qual verdade precisa ser encarada com lucidez, sem rodeios, agora?"
  },
  {
    id: "tarot-espadas-2",
    deck: "Tarot",
    category: "Arcanos Menores • Espadas (Ar)",
    name: "2 de Espadas",
    keywords: "Impasse, pausa para ponderar, equilíbrio tenso, evitar tomar partido.",
    shadow: "Negação da realidade, adiar uma escolha inevitável por medo.",
    reflection: "O que eu estou evitando olhar de frente para não ter que decidir?"
  },
  {
    id: "tarot-espadas-3",
    deck: "Tarot",
    category: "Arcanos Menores • Espadas (Ar)",
    name: "3 de Espadas",
    keywords: "Dor emocional, decepção, verdade dolorosa, luto necessário, liberação.",
    shadow: "Ficar presa à mágoa, autossabotagem pelo sofrimento.",
    reflection: "Que dor precisa ser reconhecida e atravessada para que eu possa cicatrizar?"
  },
  {
    id: "tarot-espadas-4",
    deck: "Tarot",
    category: "Arcanos Menores • Espadas (Ar)",
    name: "4 de Espadas",
    keywords: "Descanso mental, trégua, silêncio, recuperação, recolhimento.",
    shadow: "Exaustão por não parar, fuga das responsabilidades por apatia.",
    reflection: "Onde minha mente precisa de silêncio e pausa real antes da próxima ação?"
  },
  {
    id: "tarot-espadas-5",
    deck: "Tarot",
    category: "Arcanos Menores • Espadas (Ar)",
    name: "5 de Espadas",
    keywords: "Conflito desgastante, vitória vazia, disputa de ego, tensão.",
    shadow: "Querer vencer a qualquer custo, hostilidade, ressentimento.",
    reflection: "Vale a pena ganhar essa discussão se o preço for o desgaste de todos?"
  },
  {
    id: "tarot-espadas-6",
    deck: "Tarot",
    category: "Arcanos Menores • Espadas (Ar)",
    name: "6 de Espadas",
    keywords: "Transição, travessia para águas mais calmas, distanciamento saudável.",
    shadow: "Carregar problemas antigos na bagagem, resistência em partir.",
    reflection: "De qual ambiente ou padrão mental eu preciso me afastar para recuperar a paz?"
  },
  {
    id: "tarot-espadas-7",
    deck: "Tarot",
    category: "Arcanos Menores • Espadas (Ar)",
    name: "7 de Espadas",
    keywords: "Estratégia, discrição, agir com astúcia, autonomia silenciosa.",
    shadow: "Omissão, autoengano, esquivar-se de conversas necessárias.",
    reflection: "Estou agindo com estratégia saudável ou evitando encarar algo de frente?"
  },
  {
    id: "tarot-espadas-8",
    deck: "Tarot",
    category: "Arcanos Menores • Espadas (Ar)",
    name: "8 de Espadas",
    keywords: "Sensação de aprisionamento, autolimitação mental, medo de agir.",
    shadow: "Vitimização, paralisia por excesso de pensamentos negativos.",
    reflection: "Quais amarras dessa situação existem apenas nos meus pensamentos?"
  },
  {
    id: "tarot-espadas-9",
    deck: "Tarot",
    category: "Arcanos Menores • Espadas (Ar)",
    name: "9 de Espadas",
    keywords: "Ansiedade, insônia, preocupação excessiva, culpa, angústia mental.",
    shadow: "Catastrofismo, sofrer por antecipação sem buscar apoio.",
    reflection: "O que é fato concreto e o que é tormenta criada pela minha mente à noite?"
  },
  {
    id: "tarot-espadas-10",
    deck: "Tarot",
    category: "Arcanos Menores • Espadas (Ar)",
    name: "10 de Espadas",
    keywords: "Fim definitivo, esgotamento total, ponto de virada após a queda.",
    shadow: "Dramatização, resistência a aceitar que algo acabou de vez.",
    reflection: "O que chegou ao limite absoluto e agora só permite recomeçar do zero?"
  },
  {
    id: "tarot-espadas-pajem",
    deck: "Tarot",
    category: "Arcanos Menores • Espadas (Ar)",
    name: "Pajem de Espadas",
    keywords: "Curiosidade intelectual, vigilância, aprendizado rápido, questionamento.",
    shadow: "Fofoca, impaciência mental, falar antes de verificar os fatos.",
    reflection: "Que pergunta certa eu preciso fazer para enxergar além das aparências?"
  },
  {
    id: "tarot-espadas-cavaleiro",
    deck: "Tarot",
    category: "Arcanos Menores • Espadas (Ar)",
    name: "Cavaleiro de Espadas",
    keywords: "Foco direto, rapidez mental, determinação incisiva, defender ideias.",
    shadow: "Agressividade verbal, impulsividade, atropelar os sentimentos alheios.",
    reflection: "Como posso agir com rapidez e clareza sem perder a empatia no caminho?"
  },
  {
    id: "tarot-espadas-rainha",
    deck: "Tarot",
    category: "Arcanos Menores • Espadas (Ar)",
    name: "Rainha de Espadas",
    keywords: "Discernimento, honestidade direta, independência, limites claros.",
    shadow: "Frieza distante, cinismo, julgar com dureza excessiva.",
    reflection: "Onde preciso estabelecer um limite claro usando a razão e a objetividade?"
  },
  {
    id: "tarot-espadas-rei",
    deck: "Tarot",
    category: "Arcanos Menores • Espadas (Ar)",
    name: "Rei de Espadas",
    keywords: "Autoridade intelectual, ética, análise imparcial, justiça, estratégia.",
    shadow: "Autoritarismo frio, inflexibilidade, desconexão emocional.",
    reflection: "Qual seria a decisão mais justa e lúcida se eu olhasse de fora da situação?"
  },
  // ARCANOS MENORES • OUROS (TERRA)
  {
    id: "tarot-ouros-as",
    deck: "Tarot",
    category: "Arcanos Menores • Ouros (Terra)",
    name: "Ás de Ouros",
    keywords: "Semente concreta, oportunidade material, prosperidade, base prática, início sólido.",
    shadow: "Avareza, apego excessivo ao dinheiro/status, perder uma chance prática.",
    reflection: "Que oportunidade real e palpável está se abrindo agora para eu cultivar?"
  },
  {
    id: "tarot-ouros-2",
    deck: "Tarot",
    category: "Arcanos Menores • Ouros (Terra)",
    name: "2 de Ouros",
    keywords: "Adaptabilidade, malabarismo, equilíbrio entre demandas, flexibilidade prática.",
    shadow: "Desorganização, tentar abraçar mais do que dá conta, desequilíbrio financeiro/rotineiro.",
    reflection: "Como ajustar meu tempo e minhas prioridades para manter o equilíbrio no dia a dia?"
  },
  {
    id: "tarot-ouros-3",
    deck: "Tarot",
    category: "Arcanos Menores • Ouros (Terra)",
    name: "3 de Ouros",
    keywords: "Trabalho em equipe, artesanato, aprimoramento técnico, construção conjunta.",
    shadow: "Falta de alinhamento, subestimar o próprio ofício ou trabalhar isolada sem troca.",
    reflection: "Onde o capricho técnico e a troca com outras pessoas elevam a qualidade do que estou fazendo?"
  },
  {
    id: "tarot-ouros-4",
    deck: "Tarot",
    category: "Arcanos Menores • Ouros (Terra)",
    name: "4 de Ouros",
    keywords: "Conservação, segurança, controle de recursos, guardar o que foi conquistado.",
    shadow: "Apego, medo de perder ou gastar, fechamento emocional e material.",
    reflection: "O que eu estou segurando por segurança real e o que estou prendendo por medo?"
  },
  {
    id: "tarot-ouros-5",
    deck: "Tarot",
    category: "Arcanos Menores • Ouros (Terra)",
    name: "5 de Ouros",
    keywords: "Escassez, aperto financeiro ou energético, sensação de exclusão, pedir ajuda.",
    shadow: "Orgulho que impede aceitar apoio, enxergar apenas falta mesmo havendo saída.",
    reflection: "Onde sinto falta de recurso ou acolhimento e quem pode estender a mão se eu pedir?"
  },
  {
    id: "tarot-ouros-6",
    deck: "Tarot",
    category: "Arcanos Menores • Ouros (Terra)",
    name: "6 de Ouros",
    keywords: "Generosidade, troca justa, apoio mútuo, fluxo equilibrado de dar e receber.",
    shadow: "Caridade com interesse, desequilíbrio de poder, dificuldade de receber sem culpa.",
    reflection: "A troca nessa situação é equilibrada ou alguém está dando muito mais do que recebe?"
  },
  {
    id: "tarot-ouros-7",
    deck: "Tarot",
    category: "Arcanos Menores • Ouros (Terra)",
    name: "7 de Ouros",
    keywords: "Colheita em andamento, avaliação, paciência, investir e esperar amadurecer.",
    shadow: "Impaciência com o ritmo do crescimento, desistir antes do fruto amadurecer.",
    reflection: "O que já plantei aqui precisa de paciência e ajuste fino antes de colher?"
  },
  {
    id: "tarot-ouros-8",
    deck: "Tarot",
    category: "Arcanos Menores • Ouros (Terra)",
    name: "8 de Ouros",
    keywords: "Dedicação, prática constante, aperfeiçoamento, foco nos detalhes, estudo.",
    shadow: "Perfeccionismo paralisante, trabalho mecânico sem alma, exaustão por detalhe.",
    reflection: "Qual habilidade ou obra merece minha atenção contínua e paciente agora?"
  },
  {
    id: "tarot-ouros-9",
    deck: "Tarot",
    category: "Arcanos Menores • Ouros (Terra)",
    name: "9 de Ouros",
    keywords: "Autossuficiência, conforto conquistado, independência, desfrutar do próprio esforço.",
    shadow: "Isolamento por independência excessiva, culpa por aproveitar o que conquistou.",
    reflection: "Como posso desfrutar com tranquilidade da autonomia e dos resultados que construí?"
  },
  {
    id: "tarot-ouros-10",
    deck: "Tarot",
    category: "Arcanos Menores • Ouros (Terra)",
    name: "10 de Ouros",
    keywords: "Legado, estabilidade duradoura, patrimônio, estrutura de longo prazo, família/base.",
    shadow: "Peso de tradições materiais ou expectativas familiares, foco só no longo prazo.",
    reflection: "Que base duradoura e significativa estou ajudando a construir para o futuro?"
  },
  {
    id: "tarot-ouros-pajem",
    deck: "Tarot",
    category: "Arcanos Menores • Ouros (Terra)",
    name: "Pajem de Ouros",
    keywords: "Estudo prático, curiosidade concreta, pé no chão, começo paciente e metódico.",
    shadow: "Lentidão excessiva, falta de ambição, medo de errar na execução.",
    reflection: "Qual passo pequeno e concreto posso dar hoje para aprender isso na prática?"
  },
  {
    id: "tarot-ouros-cavaleiro",
    deck: "Tarot",
    category: "Arcanos Menores • Ouros (Terra)",
    name: "Cavaleiro de Ouros",
    keywords: "Constância, confiabilidade, ritmo firme, comprometimento, paciência prática.",
    shadow: "Teimosia, rotina pesada demais, demora para mudar de rota quando preciso.",
    reflection: "Onde a constância e a paciência valem mais do que velocidade agora?"
  },
  {
    id: "tarot-ouros-rainha",
    deck: "Tarot",
    category: "Arcanos Menores • Ouros (Terra)",
    name: "Rainha de Ouros",
    keywords: "Cuidado prático, acolhimento material, abundância sensata, presença encarnada.",
    shadow: "Esquecer o próprio descanso para cuidar da casa/outros, preocupação excessiva com bens.",
    reflection: "Como cuidar do meu corpo, espaço e recursos com aconchego e realismo?"
  },
  {
    id: "tarot-ouros-rei",
    deck: "Tarot",
    category: "Arcanos Menores • Ouros (Terra)",
    name: "Rei de Ouros",
    keywords: "Solidez, gestão madura, prosperidade estável, segurança, confiança prática.",
    shadow: "Materialismo duro, teimosia, medir tudo apenas por retorno financeiro.",
    reflection: "Como construir estabilidade e segurança de forma íntegra e sustentável?"
  },

  // LOPUTYN ORACLE 
  {
    id: "loputyn-1",
    deck: "Loputyn Oracle",
    category: "Loputyn • Início & Entrega",
    name: "1. Everything (Tudo)",
    keywords: "Potencial absoluto, abertura total, entrega emocional, sentir sem filtros.",
    shadow: "Sobrecarga por tentar absorver tudo de uma vez, medo de perder o controle.",
    reflection: "O que acontece quando você para de conter o que sente e se abre por inteiro?"
  },
  {
    id: "loputyn-2",
    deck: "Loputyn Oracle",
    category: "Loputyn • Limiar & Passagem",
    name: "2. Beyond the Threshold (Além do Limiar)",
    keywords: "Travessia, curiosidade, cruzar uma fronteira interna, coragem diante do novo.",
    shadow: "Hesitação na soleira, medo de deixar o território conhecido.",
    reflection: "Qual porta está entreaberta esperando apenas a sua decisão de atravessar?"
  },
  {
    id: "loputyn-3",
    deck: "Loputyn Oracle",
    category: "Loputyn • Desejo & Olhar",
    name: "3. Through Your Eyes (Através dos Seus Olhos)",
    keywords: "Empatia, mudança de perspectiva, reconhecer-se no outro, intimidade.",
    shadow: "Projetar expectativas no outro ou esquecer o próprio ponto de vista.",
    reflection: "O que você enxerga quando tenta olhar essa situação com gentileza e sem defesa?"
  },
  {
    id: "loputyn-4",
    deck: "Loputyn Oracle",
    category: "Loputyn • Corpo & Sensibilidade",
    name: "4. Nakedness (Nudez)",
    keywords: "Vulnerabilidade honesta, despir-se de máscaras, verdade crua, aceitação.",
    shadow: "Sentir-se exposta demais, vergonha ou necessidade de esconder quem você é.",
    reflection: "Qual máscara ou armadura você pode tirar quando está segura consigo mesma?"
  },
  {
    id: "loputyn-5",
    deck: "Loputyn Oracle",
    category: "Loputyn • Sombra & Raízes",
    name: "5. Under the Skin (Sob a Pele)",
    keywords: "Desejo profundo, memória marcada no corpo, aquilo que pulsa em silêncio.",
    shadow: "Reprimir impulsos legítimos ou carregar marcas antigas sem elaborá-las.",
    reflection: "O que continua pulsando por baixo da superfície mesmo quando você finge calma?"
  },
  {
    id: "loputyn-6",
    deck: "Loputyn Oracle",
    category: "Loputyn • Vínculo & Confiança",
    name: "6. Trust (Confiança)",
    keywords: "Entrega consciente, baixar a guarda aos poucos, segurança construída.",
    shadow: "Desconfiança rígida ou entrega ingênua sem observar os sinais.",
    reflection: "O que você precisa sentir ou observar para confiar mais em si e no processo?"
  },
  {
    id: "loputyn-7",
    deck: "Loputyn Oracle",
    category: "Loputyn • Dualidade",
    name: "7. Duality (Dualidade)",
    keywords: "Convivência entre Donzela e Lobo, luz e instinto, integrar opostos internos.",
    shadow: "Guerra interna entre o que você 'deveria' ser e o que você realmente quer.",
    reflection: "Como acolher tanto o seu lado delicado quanto o seu lado selvagem hoje?"
  },
  {
    id: "loputyn-8",
    deck: "Loputyn Oracle",
    category: "Loputyn • Silêncio",
    name: "8. Keeping Quiet (Manter o Silêncio)",
    keywords: "Pausa estratégica, escuta profunda, guardar energia antes de falar.",
    shadow: "Calar-se por medo de desagradar ou engolir o que precisa ser dito.",
    reflection: "Esse silêncio está te protegendo e dando clareza ou está te sufocando?"
  },
  {
    id: "loputyn-9",
    deck: "Loputyn Oracle",
    category: "Loputyn • Sedução & Instinto",
    name: "9. Temptation (Tentação)",
    keywords: "Atração magnética, fascínio pelo proibido, despertar do desejo.",
    shadow: "Ceder a impulsos que te afastam do que realmente importa.",
    reflection: "O que te atrai tanto agora — e o que esse desejo revela sobre o que te falta?"
  },
  {
    id: "loputyn-10",
    deck: "Loputyn Oracle",
    category: "Loputyn • Alquimia",
    name: "10. Transmutation (Transmutação)",
    keywords: "Transformar dor em força, renascimento simbólico, mudar de pele.",
    shadow: "Apego ao sofrimento conhecido por medo de quem você será depois da mudança.",
    reflection: "Qual emoção pesada está pronta para ser transformada em criação ou força?"
  },
  {
    id: "loputyn-11",
    deck: "Loputyn Oracle",
    category: "Loputyn • Vínculo & Escuta",
    name: "11. Complicity (Cumplicidade)",
    keywords: "Sintonia silenciosa, aliança verdadeira, reconhecimento mútuo.",
    shadow: "Pactos silenciosos que mantêm padrões pouco saudáveis.",
    reflection: "Com quem ou com qual parte de si mesma você sente verdadeira cumplicidade?"
  },
  {
    id: "loputyn-12",
    deck: "Loputyn Oracle",
    category: "Loputyn • Mistério",
    name: "12. Secrets (Segredos)",
    keywords: "O que ainda precisa amadurecer no escuro, intimidade protegida.",
    shadow: "Ocultar verdades por culpa, medo de julgamento ou manipulação.",
    reflection: "O que merece ser guardado como sagrado e o que está pesando por ficar escondido?"
  },
  {
    id: "loputyn-13",
    deck: "Loputyn Oracle",
    category: "Loputyn • Proteção",
    name: "13. Survival Instinct (Instinto de Sobrevivência)",
    keywords: "Autoproteção, alerta vivo, força instintiva, reconhecer limites reais.",
    shadow: "Defensividade automática, desconfiança mesmo onde há segurança.",
    reflection: "Você está se protegendo de um perigo atual ou de uma memória antiga?"
  },
  {
    id: "loputyn-14",
    deck: "Loputyn Oracle",
    category: "Loputyn • Escuridão Fértil",
    name: "14. In the Dark (No Escuro)",
    keywords: "Navegar sem garantias, aguçar outros sentidos, confiar na intuição noturna.",
    shadow: "Pânico diante da incerteza, tentar forçar respostas antes da hora.",
    reflection: "O que você consegue perceber quando aceita não enxergar tudo com clareza imediata?"
  },
  {
    id: "loputyn-15",
    deck: "Loputyn Oracle",
    category: "Loputyn • Desejo",
    name: "15. Hunger (Fome)",
    keywords: "Vontade visceral, necessidade de viver plenamente, busca por nutrição real.",
    shadow: "Voracidade que nunca se sacia ou negar a si mesma o que deseja.",
    reflection: "Do que a sua alma e o seu corpo estão realmente com fome neste momento?"
  },
  {
    id: "loputyn-16",
    deck: "Loputyn Oracle",
    category: "Loputyn • Reflexo",
    name: "16. Mirror (Espelho)",
    keywords: "Autoconhecimento, ver no outro o que habita em você, lucidez.",
    shadow: "Culpar o exterior pelo que precisa ser acolhido por dentro.",
    reflection: "O que essa situação está refletindo de volta para você agora?"
  },
  {
    id: "loputyn-17",
    deck: "Loputyn Oracle",
    category: "Loputyn • Entrega & Risco",
    name: "17. Surrender (Rendição)",
    keywords: "Soltar o controle rígido, aceitar o fluxo, descanso na entrega.",
    shadow: "Submissão passiva ou desistir do próprio querer para evitar conflito.",
    reflection: "Qual batalha interna você pode soltar hoje sem perder a si mesma?"
  },
  {
    id: "loputyn-18",
    deck: "Loputyn Oracle",
    category: "Loputyn • Presença",
    name: "18. Awakening (Despertar)",
    keywords: "Consciência súbita, abrir os olhos para a própria força, novo estado interno.",
    shadow: "Querer voltar a dormir para não lidar com a responsabilidade do que viu.",
    reflection: "O que despertou em você recentemente e já não pode mais ser ignorado?"
  },
  // LOPUTYN ORACLE • PARTE 2 (CARTAS 19 A 36)
  {
    id: "loputyn-19",
    deck: "Loputyn Oracle",
    category: "Loputyn • Limites & Alcance",
    name: "19. Within Reach (Ao Alcance)",
    keywords: "Possibilidade real, proximidade, o que já está perto de se concretizar.",
    shadow: "Não estender a mão por dúvida ou achar que o que deseja está longe demais.",
    reflection: "O que já está ao seu alcance hoje e só pede um passo concreto?"
  },
  {
    id: "loputyn-20",
    deck: "Loputyn Oracle",
    category: "Loputyn • Laço & Conexão",
    name: "20. Thread (Fio)",
    keywords: "Continuidade invisível, ligação sutil, linha condutora de uma história.",
    shadow: "Ficar presa a um fio que já arrebentou ou puxar forças sem direção.",
    reflection: "Qual fio invisível conecta os acontecimentos ou sentimentos recentes da sua vida?"
  },
  {
    id: "loputyn-21",
    deck: "Loputyn Oracle",
    category: "Loputyn • Ferida & Cuidado",
    name: "21. Scar (Cicatriz)",
    keywords: "Memória de superação, marca de força, aquilo que doeu e já fechou.",
    shadow: "Tratar toda marca antiga como ferida aberta ou ter vergonha da própria história.",
    reflection: "O que essa cicatriz prova sobre a sua capacidade de atravessar tempestades?"
  },
  {
    id: "loputyn-22",
    deck: "Loputyn Oracle",
    category: "Loputyn • Vertigem & Queda",
    name: "22. Falling (Caindo)",
    keywords: "Perda de chão momentânea, entrega sem rede, soltar o que era rígido.",
    shadow: "Entrar em desespero ao perder o controle ou resistir à queda inevitável.",
    reflection: "Se você parar de lutar contra a queda, o que ela pode te revelar?"
  },
  {
    id: "loputyn-23",
    deck: "Loputyn Oracle",
    category: "Loputyn • Soberania",
    name: "23. Wild Heart (Coração Selvagem)",
    keywords: "Liberdade afetiva, autenticidade indomável, pulsar sem pedir permissão.",
    shadow: "Rejeitar vínculos saudáveis por medo de perder a própria independência.",
    reflection: "Onde o seu coração quer bater livre de expectativas externas?"
  },
  {
    id: "loputyn-24",
    deck: "Loputyn Oracle",
    category: "Loputyn • Memória & Sonho",
    name: "24. Echo (Eco)",
    keywords: "Ressonância, repetição de padrões, vozes ou sentimentos que reverberam.",
    shadow: "Confundir o eco de uma história antiga com o que está acontecendo agora.",
    reflection: "Que eco do passado ainda está ressoando no seu presente?"
  },
  {
    id: "loputyn-25",
    deck: "Loputyn Oracle",
    category: "Loputyn • Limite",
    name: "25. Boundary (Limite)",
    keywords: "Proteção saudável, saber onde você começa e o outro termina, dignidade.",
    shadow: "Ergue muros altos demais por medo ou ceder até se esgotar.",
    reflection: "Qual limite precisa ser dito ou sustentado com firmeza agora?"
  },
  {
    id: "loputyn-26",
    deck: "Loputyn Oracle",
    category: "Loputyn • Choque & Revelação",
    name: "26. Bite (Mordida)",
    keywords: "Impacto direto, verdade cortante, despertar brusco, instinto em ação.",
    shadow: "Reagir na defensiva com dureza ou machucar antes de conversar.",
    reflection: "O que te atingiu em cheio e exige uma resposta honesta e lúcida?"
  },
  {
    id: "loputyn-27",
    deck: "Loputyn Oracle",
    category: "Loputyn • Abrigo & Calma",
    name: "27. Sanctuary (Santuário)",
    keywords: "Refúgio interno, espaço seguro, descanso restaurador, paz.",
    shadow: "Esconder-se do mundo para sempre em vez de recarregar e voltar.",
    reflection: "Onde você encontra abrigo verdadeiro quando o mundo fica barulhento?"
  },
  {
    id: "loputyn-28",
    deck: "Loputyn Oracle",
    category: "Loputyn • Rastro & Caminho",
    name: "28. Footprints (Pegadas)",
    keywords: "Caminho trilhado, sinais deixados no percurso, passo a passo.",
    shadow: "Olhar só para trás e esquecer de escolher para onde apontar o próximo passo.",
    reflection: "Que marcas você já deixou no caminho — e qual rastro quer seguir agora?"
  },
  {
    id: "loputyn-29",
    deck: "Loputyn Oracle",
    category: "Loputyn • Fascínio",
    name: "29. Spell (Feitiço)",
    keywords: "Encantamento, foco hipnótico, intensidade criativa ou afetiva.",
    shadow: "Ficar enfeitiçada por uma ilusão e perder o senso de realidade.",
    reflection: "Sob qual encanto ou obsessão você está agora — e ele te fortalece ou te cega?"
  },
  {
    id: "loputyn-30",
    deck: "Loputyn Oracle",
    category: "Loputyn • Fragilidade & Força",
    name: "30. Glass (Vidro)",
    keywords: "Transparência, delicadeza, clareza cristalina, aquilo que exige cuidado.",
    shadow: "Sentir-se frágil a ponto de se quebrar ou exigir perfeição intocável.",
    reflection: "O que agora pede cuidado delicado para não estilhaçar?"
  },
  {
    id: "loputyn-31",
    deck: "Loputyn Oracle",
    category: "Loputyn • Alcateia & Pertencimento",
    name: "31. The Pack (A Alcateia)",
    keywords: "Tribo, apoio mútuo, lealdade, pertencer a um grupo com afinidade.",
    shadow: "Perder a própria voz para agradar o grupo ou sentir-se excluída.",
    reflection: "Quem caminha lado a lado com você com lealdade e respeito mútuo?"
  },
  {
    id: "loputyn-32",
    deck: "Loputyn Oracle",
    category: "Loputyn • Solitude",
    name: "32. Solitude (Solitude)",
    keywords: "Estar só com gosto, recolhimento fértil, clareza no próprio eixo.",
    shadow: "Confundir solidão escolhida com abandono ou rejeição.",
    reflection: "O que você descobre sobre si mesma quando fica em silêncio sozinha?"
  },
  {
    id: "loputyn-33",
    deck: "Loputyn Oracle",
    category: "Loputyn • Fogo & Impulso",
    name: "33. Ember (Brasa)",
    keywords: "Chama latente, desejo que não apagou, calor que espera sopro.",
    shadow: "Deixar uma brasa boa esfriar por falta de cuidado ou soprar forte demais.",
    reflection: "Qual brasa interna ainda guarda calor e precisa de atenção suave para reacender?"
  },
  {
    id: "loputyn-34",
    deck: "Loputyn Oracle",
    category: "Loputyn • Mudança de Pele",
    name: "34. Shedding (Trocar de Pele)",
    keywords: "Renovação, deixar cair o que ficou apertado, ciclo novo.",
    shadow: "Segurar uma pele velha que já não serve mais por medo do vazio.",
    reflection: "O que ficou apertado demais em você e já está pronto para cair fora?"
  },
  {
    id: "loputyn-35",
    deck: "Loputyn Oracle",
    category: "Loputyn • Promessa & Horizonte",
    name: "35. Dawn (Aurora)",
    keywords: "Primeira luz, recomeço suave, clareza chegando após a noite.",
    shadow: "Impaciência antes de o dia clarear ou desacreditar da manhã.",
    reflection: "Qual primeiro sinal de luz ou recomeço você já consegue notar hoje?"
  },
  {
    id: "loputyn-36",
    deck: "Loputyn Oracle",
    category: "Loputyn • Fechamento & Totalidade",
    name: "36. Unbound (Sem Amarras)",
    keywords: "Libertação, inteireza, caminhar sem correntes, autonomia plena.",
    shadow: "Medo da própria liberdade ou sentir-se sem chão quando as amarras caem.",
    reflection: "Como você age e cria quando não há mais amarras te segurando?"
  },

  // ORÁCULO DAS DEUSAS • PARTE 1 (CARTAS 1 A 22)
  {
    id: "deusa-airmed",
    deck: "Oráculo das Deusas",
    category: "Panteão Celta • Cura & Ervas",
    name: "Airmed — Cura & Conhecimento das Plantas",
    keywords: "Cura física e emocional, medicina natural, restauração, cuidado atento.",
    shadow: "Ignorar os sinais do próprio corpo ou tentar curar tudo sozinha sem pausa.",
    reflection: "Que cuidado, descanso ou remédio natural o meu corpo e minha mente pedem agora?"
  },
  {
    id: "deusa-amaterasu",
    deck: "Oráculo das Deusas",
    category: "Panteão Japonês • Luz Solar & Dignidade",
    name: "Amaterasu — Luz & Presença Radiante",
    keywords: "Clareza, dignidade, voltar à luz após o recolhimento, vitalidade.",
    shadow: "Esconder o próprio brilho por mágoa ou exigir luz sem respeitar o recolhimento.",
    reflection: "O que precisa sair do recolhimento e voltar à luz com serenidade hoje?"
  },
  {
    id: "deusa-anuket",
    deck: "Oráculo das Deusas",
    category: "Panteão Egípcio • Águas & Fluxo",
    name: "Anuket — Fluxo & Renovação",
    keywords: "Deixar fluir, fertilidade criativa, movimento natural, limpeza emocional.",
    shadow: "Tentar represar o que precisa correr ou forçar um ritmo artificial.",
    reflection: "Onde posso parar de forçar e deixar o fluxo natural seguir seu curso?"
  },
  {
    id: "deusa-artemis",
    deck: "Oráculo das Deusas",
    category: "Panteão Grego • Floresta & Independência",
    name: "Ártemis — Autonomia, Foco & Proteção",
    keywords: "Independência, foco aguçado, amor pela natureza e liberdade, limites firmes.",
    shadow: "Fechamento excessivo, frieza defensiva ou dificuldade de pedir ajuda.",
    reflection: "Qual liberdade ou espaço pessoal eu preciso proteger com firmeza agora?"
  },
  {
    id: "deusa-athena",
    deck: "Oráculo das Deusas",
    category: "Panteão Grego • Sabedoria & Estratégia",
    name: "Atena — Estratégia, Clareza & Ofício",
    keywords: "Sabedoria prática, visão estratégica, habilidade técnica, decisões lúcidas.",
    shadow: "Racionalizar demais e abafar a intuição ou o coração.",
    reflection: "Qual plano claro e inteligente posso traçar antes de agir?"
  },
  {
    id: "deusa-bastet",
    deck: "Oráculo das Deusas",
    category: "Panteão Egípcio • Proteção, Alegria & Instinto",
    name: "Bastet — Proteção Felina, Prazer & Graça",
    keywords: "Proteção do lar e dos afetos, leveza, sensualidade, agilidade intuitiva.",
    shadow: "Arranhar na defensiva sem necessidade ou esconder o afeto por orgulho.",
    reflection: "Como unir proteção, leveza e alegria no meu dia a dia?"
  },
  {
    id: "deusa-brigid",
    deck: "Oráculo das Deusas",
    category: "Panteão Celta • Fogo, Poesia & Forja",
    name: "Brigid — Chama Criativa & Coragem",
    keywords: "Inspiração, coragem criativa, ofício, cura e fogo interior.",
    shadow: "Apagar a própria chama por insegurança ou medo de se destacar.",
    reflection: "Qual chama criativa ou propósito eu preciso alimentar neste momento?"
  },
  {
    id: "deusa-cerridwen",
    deck: "Oráculo das Deusas",
    category: "Panteão Celta • Caldeirão & Transformação",
    name: "Cerridwen — Caldeirão da Inspiração & Metamorfose",
    keywords: "Transformação profunda, sabedoria gestada no tempo, renascimento criativo.",
    shadow: "Impaciência com o processo de amadurecimento ou medo do desconhecido.",
    reflection: "O que está cozinhando devagar no meu caldeirão interno e pede paciência?"
  },
  {
    id: "deusa-demeter",
    deck: "Oráculo das Deusas",
    category: "Panteão Grego • Terra & Colheita",
    name: "Deméter — Nutrição, Paciência & Ciclos da Terra",
    keywords: "Fertilidade, colheita, cuidado paciente, ciclos de espera e florescimento.",
    shadow: "Superproteção sufocante ou tristeza prolongada por não ver frutos imediatos.",
    reflection: "Qual semente estou cuidando com paciência enquanto aguardo o tempo certo?"
  },
  {
    id: "deusa-freya",
    deck: "Oráculo das Deusas",
    category: "Panteão Nórdico • Desejo, Magia & Coragem",
    name: "Freya — Magnetismo, Autoestima & Soberania",
    keywords: "Amor-próprio, desejo vivo, magia intuitiva, coragem para escolher o próprio caminho.",
    shadow: "Buscar valorização externa ou confundir intensidade com falta de limites.",
    reflection: "Como honrar o meu próprio desejo e valor sem depender da aprovação de ninguém?"
  },
  {
    id: "deusa-gaia",
    deck: "Oráculo das Deusas",
    category: "Panteão Grego • Terra Viva & Ancoragem",
    name: "Gaia — Ancoragem, Base & Presença",
    keywords: "Estabilidade, pés no chão, conexão com o corpo e com a terra, sustentação.",
    shadow: "Peso excessivo ou sensação de estar soterrada por demandas.",
    reflection: "O que me ajuda a voltar ao eixo, respirar e sentir chão firme sob os pés?"
  },
  {
    id: "deusa-hathor",
    deck: "Oráculo das Deusas",
    category: "Panteão Egípcio • Alegria, Arte & Afeto",
    name: "Hathor — Celebração, Arte, Música & Ternura",
    keywords: "Alegria de viver, beleza, expressão artística, afeto acolhedor.",
    shadow: "Fugir de responsabilidades sérias apenas com distração.",
    reflection: "Onde posso convidar mais beleza, arte e leveza para a minha rotina?"
  },
  {
    id: "deusa-hecate",
    deck: "Oráculo das Deusas",
    category: "Panteão Grego • Encruzilhadas & Mistério",
    name: "Hécate — Encruzilhada, Tocha & Sabedoria Oculta",
    keywords: "Escolhas importantes, intuição aguçada, passagem entre fases, autonomia.",
    shadow: "Paralisia diante de várias opções ou medo de olhar para as sombras.",
    reflection: "Com a luz da tocha na mão, qual escolha faz mais sentido para a minha verdade?"
  },
  {
    id: "deusa-hera",
    deck: "Oráculo das Deusas",
    category: "Panteão Grego • Soberania & Compromisso",
    name: "Hera — Respeito Próprio, Honra & Limites",
    keywords: "Dignidade, padrões elevados, compromisso consciente, autoridade pessoal.",
    shadow: "Ciúme, mágoa ou exigir lealdade sem olhar para as próprias atitudes.",
    reflection: "Quais padrões de respeito mútuo eu não abro mão de manter?"
  },
  {
    id: "deusa-isis",
    deck: "Oráculo das Deusas",
    category: "Panteão Egípcio • Magia, Sabedoria & Reconstrução",
    name: "Ísis — Reconstrução, Magia Sábia & Proteção",
    keywords: "Reunir o que se espalhou, sabedoria mágica, cura, perseverança amorosa.",
    shadow: "Tentar consertar tudo sozinha e assumir culpas que não são suas.",
    reflection: "Que partes de mim ou de um projeto eu preciso reunir com calma e sabedoria?"
  },
  {
    id: "deusa-kali",
    deck: "Oráculo das Deusas",
    category: "Panteão Hindu • Corte do Ilusório & Libertação",
    name: "Kali — Libertação Radical & Verdade Sem Véu",
    keywords: "Cortar o que aprisiona, coragem feroz, fim de ilusões, transformação.",
    shadow: "Destruir por impulso sem discernimento ou viver em estado de guerra interna.",
    reflection: "O que precisa ser cortado de uma vez para que a verdade respire livre?"
  },
  {
    id: "deusa-lakshmi",
    deck: "Oráculo das Deusas",
    category: "Panteão Hindu • Prosperidade & Graça",
    name: "Lakshmi — Abundância, Gratidão & Fluxo Próspero",
    keywords: "Prosperidade, abertura para receber, harmonia, cultivo do que floresce.",
    shadow: "Apego material ou sensação de nunca ter o bastante mesmo tendo.",
    reflection: "Como cultivar gratidão e abertura para receber o que é bom e justo?"
  },
  {
    id: "deusa-morrigan",
    deck: "Oráculo das Deusas",
    category: "Panteão Celta • Soberania, Coragem & Destino",
    name: "The Morrigan — Coragem, Visão Ampla & Transformação",
    keywords: "Enfrentar desafios de frente, força interior, clareza nos momentos decisivos.",
    shadow: "Enxergar apenas conflito ou deixar o medo ditar os movimentos.",
    reflection: "Qual verdade corajosa eu preciso assumir para seguir adiante com firmeza?"
  },
  {
    id: "deusa-nephthys",
    deck: "Oráculo das Deusas",
    category: "Panteão Egípcio • Limiares, Luto & Transição",
    name: "Néftis — Acolhimento das Transições & Despedidas",
    keywords: "Atravessar finais com dignidade, acolher a tristeza, o que fica nas bordas.",
    shadow: "Ficar presa ao luto sem permitir a passagem para o novo ciclo.",
    reflection: "Como posso honrar o que terminou sem me prender à dor do encerramento?"
  },
  {
    id: "deusa-nyx",
    deck: "Oráculo das Deusas",
    category: "Panteão Grego • Noite & Profundidade",
    name: "Nyx — Mistério da Noite, Sonhos & Silêncio",
    keywords: "Profundidade, sonhos, sabedoria da noite, espaço para o inconsciente.",
    shadow: "Medo do escuro ou fugir do silêncio interior.",
    reflection: "Que mensagem os meus sonhos, silêncios ou intuições trazem durante a noite?"
  },
  {
    id: "deusa-oshun",
    deck: "Oráculo das Deusas",
    category: "Panteão Yorubá • Águas Doces, Amor & Prosperidade",
    name: "Oxum — Doçura, Afeto, Fertilidade & Diplomacia",
    keywords: "Amor próprio, gentileza com força, abundância, fluidez emocional e criativa.",
    shadow: "Engolir mágoas para manter a aparência doce ou exigir afeto sem se nutrir.",
    reflection: "Como posso cuidar do meu coração e atrair abundância com doçura e firmeza?"
  },
  {
    id: "deusa-persephone",
    deck: "Oráculo das Deusas",
    category: "Panteão Grego • Submundo, Primavera & Ciclos",
    name: "Perséfone — Dupla Pertencença, Travessia & Renascimento",
    keywords: "Transitar entre luz e sombra, amadurecimento nas profundezas, retorno à vida.",
    shadow: "Sentir-se dividida entre dois mundos ou negar a própria força adquirida.",
    reflection: "O que aprendi nas fases mais profundas que agora levo para a minha primavera?"
  },
  // ORÁCULO DAS DEUSAS • PARTE 2 (CARTAS 23 A 44)
  {
    id: "deusa-quan-yin",
    deck: "Oráculo das Deusas",
    category: "Tradição Budista/Leste Asiático • Compaixão & Escuta",
    name: "Quan Yin — Compaixão, Escuta Atenta & Paz",
    keywords: "Compaixão por si e pelos outros, escuta sem julgamento, serenidade.",
    shadow: "Assumir a dor do mundo inteiro até se esgotar ou evitar confrontos necessários.",
    reflection: "Onde posso responder com mais compaixão — especialmente comigo mesma — hoje?"
  },
  {
    id: "deusa-rhiannon",
    deck: "Oráculo das Deusas",
    category: "Panteão Celta • Cavalgada, Pássaros & Dignidade",
    name: "Rhiannon — Paciência, Elegância & Verdade Revelada",
    keywords: "Manter a postura mesmo sob mal-entendidos, ritmo próprio, encanto e firmeza.",
    shadow: "Apressar-se para provar inocência ou ceder ao desespero diante de atrasos.",
    reflection: "Como sustentar minha calma e minha verdade enquanto o tempo revela o quadro inteiro?"
  },
  {
    id: "deusa-saraswati",
    deck: "Oráculo das Deusas",
    category: "Panteão Hindu • Artes, Palavra & Sabedoria",
    name: "Saraswati — Expressão Criativa, Estudo & Fluidez",
    keywords: "Criatividade, escrita, música, estudo, clareza na expressão das ideias.",
    shadow: "Bloqueio criativo por autocrítica ou falar/criar sem escutar o próprio ritmo.",
    reflection: "Qual forma de expressão artística ou estudo quer ganhar voz através de mim agora?"
  },
  {
    id: "deusa-sekhmet",
    deck: "Oráculo das Deusas",
    category: "Panteão Egípcio • Fogo Protetor & Cura",
    name: "Sekhmet — Coragem Feroz, Limites & Cura Profunda",
    keywords: "Força protetora, coragem de impor limites, vitalidade, encerrar o que fere.",
    shadow: "Raiva explosiva sem direção ou reprimir o fogo interno por medo de assustar.",
    reflection: "Que limite feroz e necessário preciso impor para proteger minha energia e paz?"
  },
  {
    id: "deusa-selene",
    deck: "Oráculo das Deusas",
    category: "Panteão Grego • Lua & Ciclos Noturnos",
    name: "Selene — Ritmo Lunar, Intuição & Sensibilidade",
    keywords: "Seguir o próprio ritmo cíclico, intuição, serenidade noturna, observação.",
    shadow: "Cobrar constância linear de uma energia que funciona por fases e marés.",
    reflection: "Em que fase do meu ciclo emocional ou criativo estou agora?"
  },
  {
    id: "deusa-skadi",
    deck: "Oráculo das Deusas",
    category: "Panteão Nórdico • Inverno, Montanha & Independência",
    name: "Skadi — Foco, Autonomia & Firmeza nas Alturas",
    keywords: "Clareza fria, independência, caminhar por terrenos difíceis com precisão.",
    shadow: "Distanciamento emocional excessivo ou dificuldade de aceitar aproximação.",
    reflection: "Onde preciso de cabeça fria, foco e autonomia para atravessar este terreno?"
  },
  {
    id: "deusa-sophia",
    deck: "Oráculo das Deusas",
    category: "Tradição Gnóstica/Filosófica • Sabedoria & Busca",
    name: "Sophia — Sabedoria Profunda & Aprendizado pela Experiência",
    keywords: "Busca por sentido, aprendizado através dos próprios passos, visão ampla.",
    shadow: "Culpar-se por erros de percurso em vez de extrair sabedoria deles.",
    reflection: "Que lição de sabedoria esta experiência está me convidando a integrar?"
  },
  {
    id: "deusa-sul",
    deck: "Oráculo das Deusas",
    category: "Panteão Celta • Sol & Olho da Manhã",
    name: "Sul — Clareza, Calor & Revelação",
    keywords: "Iluminar o que estava obscuro, clareza mental, aquecimento gradual.",
    shadow: "Exposição excessiva ou tentar forçar luz onde ainda há necessidade de sombra.",
    reflection: "Que assunto ou dúvida precisa ser iluminado com clareza simples agora?"
  },
  {
    id: "deusa-tara",
    deck: "Oráculo das Deusas",
    category: "Tradição Budista Tibetana • Ação Compassiva & Proteção",
    name: "Tara — Prontidão, Coragem & Proteção Ativa",
    keywords: "Ação compassiva, superação de medos, apoio rápido no momento certo.",
    shadow: "Agir por ansiedade em vez de presença serena ou esquecer de proteger a si mesma.",
    reflection: "Qual gesto prático e compassivo posso fazer agora para destravar a situação?"
  },
  {
    id: "deusa-tiamat",
    deck: "Oráculo das Deusas",
    category: "Panteão Mesopotâmico • Águas Primordiais & Criação",
    name: "Tiamat — Potência Primordial, Criação & Força Ancestral",
    keywords: "Força criadora bruta, origem, potência anterior às regras, coragem primordial.",
    shadow: "Sentir-se ameaçada pela própria potência ou temer o caos criativo.",
    reflection: "Que força criadora profunda quer nascer de mim sem pedir licença ao medo?"
  },
  {
    id: "deusa-vesta",
    deck: "Oráculo das Deusas",
    category: "Panteão Romano • Lareira, Foco & Sagrado Cotidiano",
    name: "Vesta — Centro, Foco & Sagrado do Lar",
    keywords: "Manter o fogo aceso no centro, simplicidade, devoção ao essencial, paz interna.",
    shadow: "Espalhar energia em mil frentes e perder o próprio centro de gravidade.",
    reflection: "Qual é o fogo central que eu preciso manter aceso todos os dias, faça chuva ou sol?"
  },
  {
    id: "deusa-yemaya",
    deck: "Oráculo das Deusas",
    category: "Panteão Yorubá • Oceano, Maternidade & Profundidade",
    name: "Iemanjá — Oceano Emocional, Acolhimento & Força Materna",
    keywords: "Acolhimento profundo, força das águas, proteção, fertilidade emocional.",
    shadow: "Carregar culpas ou dores alheias como se fossem um oceano inteiro nas costas.",
    reflection: "Como acolher minhas emoções como ondas que vêm e vão, sem me afogar nelas?"
  },
  {
    id: "deusa-aegir-ran",
    deck: "Oráculo das Deusas",
    category: "Panteão Nórdico • Profundezas do Mar & Rede",
    name: "Ran — Profundezas, Correntezas & O Que Fica Submerso",
    keywords: "Olhar para o que está submerso, forças profundas, respeito às correntezas.",
    shadow: "Deixar-se puxar por correntezas inconscientes sem perceber o movimento.",
    reflection: "Que correnteza emocional ou oculta está puxando a minha atenção por baixo?"
  },
  {
    id: "deusa-alcyone",
    deck: "Oráculo das Deusas",
    category: "Panteão Grego • Calmaria & Inverno Sereno",
    name: "Halcyon — Calmaria Após a Tempestade",
    keywords: "Paz restaurada, trégua, serenidade no meio do inverno, respiro.",
    shadow: "Desconfiar da calmaria ou achar que só há valor quando há crise.",
    reflection: "Como aproveitar esse momento de calmaria para descansar e organizar o próximo passo?"
  },
  {
    id: "deusa-anansi-mother",
    deck: "Oráculo das Deusas",
    category: "Panteão Akan/África Ocidental • Histórias & Teias",
    name: "A Grande Tecelã — Histórias, Padrões & Astúcia",
    keywords: "Tecer narrativas, enxergar conexões entre fatos, inteligência criativa.",
    shadow: "Enredar-se em histórias que já não ajudam ou manipular os fios da situação.",
    reflection: "Qual história estou contando sobre isso — e que nova trama posso tecer agora?"
  },
  {
    id: "deusa-aradia",
    deck: "Oráculo das Deusas",
    category: "Tradição Bruxa Italiana • Liberdade, Lua & Magia",
    name: "Aradia — Soberania Bruxa, Liberdade & Prática Própria",
    keywords: "Liberdade espiritual, prática autêntica, coragem de construir o próprio caminho.",
    shadow: "Seguir fórmulas prontas sem sentir verdade ou julgar caminhos diferentes.",
    reflection: "O que torna a minha prática e a minha jornada verdadeiramente minhas?"
  },
  {
    id: "deusa-belisama",
    deck: "Oráculo das Deusas",
    category: "Panteão Celta • Luz, Artesanato & Rio",
    name: "Belisama — Ofício Luminoso, Arte & Fluidez",
    keywords: "Maestria artesanal, brilho criativo, fluir com elegância e propósito.",
    shadow: "Duvidar do próprio talento artesanal ou reter o que deveria circular.",
    reflection: "Que criação ou habilidade minha merece sair para o mundo com mais brilho?"
  },
  {
    id: "deusa-cailleach",
    deck: "Oráculo das Deusas",
    category: "Panteão Celta • Inverno, Rocha & Sabedoria Anciã",
    name: "Cailleach — Sabedoria do Inverno, Pedra & Renovação",
    keywords: "Força antiga, resistência ao frio, limpeza do supérfluo antes da primavera.",
    shadow: "Endurecer demais por fora para não sentir o frio por dentro.",
    reflection: "O que o inverno deste ciclo está podando para preparar uma renovação real?"
  },
  {
    id: "deusa-frigg",
    deck: "Oráculo das Deusas",
    category: "Panteão Nórdico • Presciência, Lar & Silêncio Sábio",
    name: "Frigg — Visão Sábia, Cuidado do Lar & Discernimento",
    keywords: "Sabedoria silenciosa, cuidado com o que importa, visão de conjunto.",
    shadow: "Tentar prever e controlar cada detalhe sozinha sem descansar.",
    reflection: "Que cuidado silencioso e consistente fortalece o meu espaço e a minha paz?"
  },
  {
    id: "deusa-ginevra-morgana",
    deck: "Oráculo das Deusas",
    category: "Tradição Arthuriana/Insular • Névoa, Intuição & Mistério",
    name: "Morgana — Névoa, Cura Oculta & Transformação",
    keywords: "Intuição nas brumas, transformação discreta, sabedoria além do óbvio.",
    shadow: "Jogar com ambiguidade por medo de transparência ou viver apenas nas sombras.",
    reflection: "O que está se transformando discretamente por trás das névoas agora?"
  },
  {
    id: "deusa-parvati",
    deck: "Oráculo das Deusas",
    category: "Panteão Hindu • Devoção, Força & União",
    name: "Parvati — Devoção Constante, Paciência & Poder Interior",
    keywords: "Perseverança amorosa, força silenciosa, entrega com firmeza de propósito.",
    shadow: "Esperar demais por mudança externa sem reconhecer a própria força de sustentar.",
    reflection: "O que eu sustento com devoção e constância mesmo quando ninguém vê?"
  },
  {
    id: "deusa-sedna",
    deck: "Oráculo das Deusas",
    category: "Panteão Inuit • Águas Geladas, Limites & Justiça",
    name: "Sedna — Limites Profundos, Dignidade & Mar Gelado",
    keywords: "Exigir respeito real, cortar o que puxa para o fundo, soberania nas águas frias.",
    shadow: "Guardar ressentimento gelado sem colocar um limite claro e firme.",
    reflection: "Onde eu preciso exigir mais respeito e soltar o que está me puxando para o fundo?"
  },
];
// CONFIGURAÇÃO DO GOOGLE SHEETS (APPS SCRIPT)
const API_URL = "COLE_SUA_URL_DO_APPS_SCRIPT_AQUI";

let userNotes = JSON.parse(localStorage.getItem("grimorio_notes")) || [
  {
    id: "1",
    title: "Primeira intenção de estudo",
    deck: "Livre",
    tags: "#início, #intuição",
    content: "Observar primeiro o que a imagem desperta antes de ler o significado teórico.",
    date: new Date().toLocaleDateString("pt-BR")
  }
];

let personalCardNotes = JSON.parse(localStorage.getItem("grimorio_card_notes")) || {};
let currentDeckFilter = "all";

function saveNotesLocal() {
  localStorage.setItem("grimorio_notes", JSON.stringify(userNotes));
}

// NAVEGAÇÃO ENTRE ABAS
document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));
    btn.classList.add("active");
    const target = document.getElementById(btn.dataset.tab);
    if (target) target.classList.add("active");
  });
});

// 1. ORÁCULO DE NOTAS & CADERNO DE CAMPO
function renderNotes() {
  const list = document.getElementById("notesList");
  const deckFilterEl = document.getElementById("filterNoteDeck");
  const searchEl = document.getElementById("searchNotes");
  if (!list || !deckFilterEl || !searchEl) return;

  const deckFilter = deckFilterEl.value;
  const query = searchEl.value.toLowerCase();

  const filtered = userNotes.filter(note => {
    const matchesDeck = deckFilter === "all" || note.deck === deckFilter;
    const matchesText =
      String(note.title || "").toLowerCase().includes(query) ||
      String(note.content || "").toLowerCase().includes(query) ||
      String(note.tags || "").toLowerCase().includes(query);
    return matchesDeck && matchesText;
  });

  list.innerHTML = filtered.length
    ? filtered.map(note => `
      <div class="note-item">
        <div class="note-item-header">
          <span class="badge">${note.deck}</span>
          <button type="button" class="delete-btn" onclick="deleteNote('${note.id}')">✕</button>
        </div>
        <h4>${note.title}</h4>
        <p style="margin: 0.35rem 0; font-size: 0.9rem;">${note.content}</p>
        <small style="color: var(--muted);">${note.tags} • ${note.date}</small>
      </div>
    `).join("")
    : `<p class="subtitle">Nenhuma anotação encontrada para este filtro.</p>`;
}

document.getElementById("noteForm").addEventListener("submit", async e => {
  e.preventDefault();
  const newNote = {
    id: String(Date.now()),
    title: document.getElementById("noteTitle").value.trim(),
    deck: document.getElementById("noteDeck").value,
    tags: document.getElementById("noteTags").value.trim() || "#grimório",
    content: document.getElementById("noteContent").value.trim(),
    date: new Date().toLocaleDateString("pt-BR")
  };
  userNotes.unshift(newNote);
  saveNotesLocal();
  renderNotes();
  e.target.reset();
  await postToSheets({ action: "addNote", note: newNote });
});

window.deleteNote = async function(id) {
  userNotes = userNotes.filter(n => String(n.id) !== String(id));
  saveNotesLocal();
  renderNotes();
  await postToSheets({ action: "deleteNote", id: String(id) });
};

document.getElementById("drawNoteBtn").addEventListener("click", () => {
  if (!userNotes.length) return;
  const randomNote = userNotes[Math.floor(Math.random() * userNotes.length)];
  const display = document.getElementById("drawnNoteDisplay");
  document.getElementById("drawnNoteTag").textContent = `${randomNote.deck} • ${randomNote.tags}`;
  document.getElementById("drawnNoteTitle").textContent = randomNote.title;
  document.getElementById("drawnNoteBody").textContent = randomNote.content;
  document.getElementById("drawnNoteDate").textContent = `Registrada em ${randomNote.date}`;
  display.classList.remove("hidden");
});

document.getElementById("filterNoteDeck").addEventListener("change", renderNotes);
document.getElementById("searchNotes").addEventListener("input", renderNotes);

// 2. BIBLIOTECA DE CARTAS
function renderCards() {
  const grid = document.getElementById("cardsGrid");
  const searchEl = document.getElementById("searchCards");
  if (!grid || !searchEl) return;

  const query = searchEl.value.toLowerCase();

  const filtered = CARDS_DATA.filter(card => {
    const matchesDeck = currentDeckFilter === "all" || card.deck === currentDeckFilter;
    const matchesQuery =
      card.name.toLowerCase().includes(query) ||
      card.keywords.toLowerCase().includes(query) ||
      card.category.toLowerCase().includes(query) ||
      card.shadow.toLowerCase().includes(query);
    return matchesDeck && matchesQuery;
  });

  grid.innerHTML = filtered.map(card => `
    <article class="tarot-card">
      <div class="note-item-header">
        <span class="badge">${card.deck}</span>
        <small>${card.category}</small>
      </div>
      <h3>${card.name}</h3>
      <p><strong>Luz / Essência:</strong> ${card.keywords}</p>
      <p><strong>Sombra / Alerta:</strong> ${card.shadow}</p>
      <p style="color: var(--muted); font-size: 0.86rem;"><em>"${card.reflection}"</em></p>
      <label style="margin-top: 0.4rem; margin-bottom: 0;">Minhas anotações pessoais:
        <textarea placeholder="Escreva sua intuição sobre esta carta..." onchange="saveCardNote('${card.id}', this.value)">${personalCardNotes[card.id] || ""}</textarea>
      </label>
    </article>
  `).join("");
}

window.saveCardNote = async function(cardId, text) {
  personalCardNotes[cardId] = text;
  localStorage.setItem("grimorio_card_notes", JSON.stringify(personalCardNotes));
  await postToSheets({ action: "saveCardNote", cardId, note: text });
};

document.querySelectorAll(".deck-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".deck-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentDeckFilter = btn.dataset.deck;
    renderCards();
  });
});

document.getElementById("searchCards").addEventListener("input", renderCards);

// 3. SIMULADOR DE TIRAGEM (COM SIGNIFICADO OCULTO PARA TREINO)
function renderSimulation(cards, labels = []) {
  const container = document.getElementById("simResults");
  const revealBtn = document.getElementById("revealSimBtn");
  if (!container || !revealBtn) return;

  revealBtn.classList.remove("hidden");

  container.innerHTML = cards.map((card, i) => `
    <article class="tarot-card">
      <span class="badge">${labels[i] || card.deck}</span>
      <h3>${card.name}</h3>
      <small>${card.category}</small>
      <div class="sim-meaning hidden">
        <p style="margin-top:0.5rem;"><strong>Essência:</strong> ${card.keywords}</p>
        <p><strong>Sombra:</strong> ${card.shadow}</p>
        <p style="color: var(--muted); font-size: 0.85rem;"><em>${card.reflection}</em></p>
      </div>
    </article>
  `).join("");
}

document.getElementById("simSingleBtn").addEventListener("click", () => {
  if (!CARDS_DATA.length) return;
  const pick = CARDS_DATA[Math.floor(Math.random() * CARDS_DATA.length)];
  renderSimulation([pick], [`Carta do Dia (${pick.deck})`]);
});

document.getElementById("simThreeDecksBtn").addEventListener("click", () => {
  const pickFrom = deck => {
    const list = CARDS_DATA.filter(c => c.deck === deck);
    return list[Math.floor(Math.random() * list.length)];
  };
  const tarotCard = pickFrom("Tarot");
  const loputynCard = pickFrom("Loputyn Oracle");
  const deusaCard = pickFrom("Oráculo das Deusas");
  const chosen = [tarotCard, loputynCard, deusaCard].filter(Boolean);

  renderSimulation(
    chosen,
    ["1. Situação (Tarot)", "2. Sombra / Emoção (Loputyn)", "3. Conselho Arquetípico (Deusa)"]
  );
});

document.getElementById("revealSimBtn").addEventListener("click", () => {
  document.querySelectorAll(".sim-meaning").forEach(el => el.classList.remove("hidden"));
});

// 4. SINCRONIZAÇÃO COM GOOGLE SHEETS
async function syncFromSheets() {
  if (!API_URL.startsWith("http")) return;
  try {
    const res = await fetch(API_URL);
    const data = await res.json();
    if (Array.isArray(data.notes) && data.notes.length) {
      userNotes = data.notes;
      saveNotesLocal();
    }
    if (data.cardNotes && Object.keys(data.cardNotes).length) {
      personalCardNotes = data.cardNotes;
      localStorage.setItem("grimorio_card_notes", JSON.stringify(personalCardNotes));
    }
    renderNotes();
    renderCards();
  } catch (err) {
    console.warn("Usando cache local:", err);
  }
}

async function postToSheets(payload) {
  if (!API_URL.startsWith("http")) return;
  try {
    await fetch(API_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain" },
      body: JSON.stringify(payload)
    });
  } catch (err) {
    console.error("Erro ao enviar para o Google Sheets:", err);
  }
}

// INICIALIZAÇÃO
renderNotes();
renderCards();
syncFromSheets();