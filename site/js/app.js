/**
 * SHOWRAU 2026 - Sound Cue Controller
 * Sistema de controle de sons para o Showrau do SESI SALTO 2026
 * ROTEIRO 3° B
 *
 * Recursos:
 *   - optional: true -> aparece no fluxo mas pode ser pulado com →
 *   - fadeOut: true  -> ao cortar com ESPAÇO (ou tecla F), o volume abaixa gradualmente
 *   - missing: true  -> cue aguardando o usuário carregar o arquivo MP3 (📂 Adicionar)
 *   - Pausar / Retomar som (botão ⏸/▶ ou tecla P)
 *   - Trocar / Remover / Adicionar novos sons por cena (salvo via IndexedDB + localStorage)
 */

// ========== ROTEIRO & CUE DATA ==========
const SHOW_DATA = {
  scenes: [
    // ============ CENA 1 – A ABERTURA ============
    {
      id: 'cena-1',
      number: 1,
      title: 'A ABERTURA',
      meta: 'Apresentadora: Ana Katy | Narrador(a): Gatti',
      description: 'Boas-vindas com Ana Katy e narração de abertura do Gatti apresentando a viagem no tempo com o tema Nostalgia.',
      lines: [
        { type: 'dialogue', character: 'ANA KATY (APRESENTADORA)', text: 'Bom dia a todos! Hoje não é uma manhã qualquer: este é o último ato do 3º ano do Ensino Médio. Depois de tantas provas, trabalhos e histórias pelos corredores, chegou a hora de fechar esse ciclo do jeito que a gente mais gosta. O tema do nosso Showrau é Nostalgia, porque hoje vamos ligar nossa máquina do tempo particular. Teremos um teatro de abertura cheio de memórias e, na sequência, apresentações incríveis dos colegas da escola mostrando que aqui tem muito talento escondido. Sintam-se em casa e aproveitem cada segundo!' },
        { type: 'dialogue', character: 'GATTI (NARRADOR)', text: 'Era uma vez dois cientistas que juravam ter criado a maior invenção da história: uma máquina do tempo capaz de cruzar décadas em segundos! O único detalhe é que eles esqueceram o manual de instruções! Entre fios soltos, faíscas e circuitos sobrecarregados, cada salto temporal virou uma mistura de genialidade e pura confusão.' },
        { type: 'dialogue', character: 'GATTI (NARRADOR)', text: 'Essa invenção já alterou o curso de muita história e criou momentos absolutamente inesquecíveis. Hoje, vocês são os passageiros oficiais dessa expedição: vamos viajar pelos anos 90, cruzar os anos 2000, matar a saudade dos anos 2010 e aterrissar direto no presente. Ajustem os relógios, liguem os botões e boa viagem!' },
      ],
      cues: []
    },

    // ============ CENA 2 – O EXPERIMENTO DO FUTURO ============
    {
      id: 'cena-2',
      number: 2,
      title: 'O EXPERIMENTO DO FUTURO',
      meta: 'Roteiro: 3–5 min | Personagens: Gabriel e Valle',
      description: 'Gabriel e Valle entram em cena discutindo sobre o funcionamento da máquina do tempo até causar uma falha.',
      lines: [
        { type: 'cue', cueIndex: 0 },
        { type: 'direction', text: '1° SOM — Música de máquina e tecnologia tocada no começo da Cena 2. Valle está mexendo nos controles da máquina do tempo. Gabriel entra apressado, passando pelo público, segurando algumas anotações.' },
        { type: 'dialogue', character: 'GABRIEL', text: 'Valle! Você está mexendo nisso de novo?!' },
        { type: 'dialogue', character: 'VALLE', text: 'Estou tentando fazer essa máquina funcionar, Gabriel. Diferente de algumas pessoas, eu realmente trabalho!' },
        { type: 'dialogue', character: 'GABRIEL', text: 'Trabalha? Você está há semanas dizendo que vai fazer isso funcionar e até agora nada!' },
        { type: 'dialogue', character: 'VALLE', text: 'Ah, claro! Porque ficar reclamando vai fazer ela funcionar sozinha, não é?' },
        { type: 'dialogue', character: 'GABRIEL', text: 'Pelo menos eu não fico apertando botões aleatórios e chamando isso de avanço!' },
        { type: 'dialogue', character: 'VALLE', text: 'Olha aqui, se você entende tanto, por que não faz você mesmo?' },
        { type: 'dialogue', character: 'GABRIEL', text: 'Porque, diferente de você, eu tenho bom senso e sei reconhecer quando uma ideia é horrível!' },
        { type: 'dialogue', character: 'VALLE', text: 'Horrível? Estamos falando da maior invenção da humanidade! Uma máquina capaz de viajar pelo tempo!' },
        { type: 'dialogue', character: 'GABRIEL', text: 'Uma máquina que você nem tem a capacidade de ligar.' },
        { type: 'dialogue', character: 'VALLE', text: 'Quer saber? Cansei! Vou provar que funciona agora mesmo.' },
        { type: 'direction', text: 'Valle se aproxima da máquina e começa a mexer nos controles.' },
        { type: 'dialogue', character: 'GABRIEL', text: 'Valle, espera! Você nem sabe como ligar essa coisa!' },
        { type: 'dialogue', character: 'VALLE', text: 'Claro que sei. Três botões aqui, alguns ajustes ali... O que poderia dar de tão errado?' },
        { type: 'cue', cueIndex: 1 },
        { type: 'direction', text: 'Valle aperta um botão — SOM DE EXPLOSÃO. A máquina começa a emitir sons estranhos.' },
        { type: 'dialogue', character: 'GABRIEL', text: 'Isso! Isso que poderia dar errado!' },
        { type: 'dialogue', character: 'VALLE', text: 'Você vai ficar apontando o que eu fiz ou vai ajudar a resolver?' },
        { type: 'dialogue', character: 'GABRIEL', text: 'E tem jeito de resolver essa coisa?' },
        { type: 'direction', text: 'As luzes começam a piscar. Alarmes são acionados.' },
        { type: 'cue', cueIndex: 2 },
        { type: 'direction', text: '3° SOM — ALARM + IA: BZZZT... ATENÇÃO! ERRO NO SISTEMA! CONFUSÃO TEMPORAL INICIADA! Luzes apagam e entram os personagens dos anos 90.' },
      ],
      cues: [
        { id: 'cue-abertura', label: '1° SOM – MACHINE SOUND + TECHNOLOGY', file: 'audio/01-abertura-maquina-tecnologia.mp3', description: 'Início da Cena 2: máquina e tecnologia (volume baixo programado)', defaultVolume: 0.25 },
        { id: 'cue-explosion', label: '2° SOM – EXPLOSION', file: 'audio/02-explosion.mp3', description: 'Explosão quando Valle aperta o botão' },
        { id: 'cue-alarm-ia', label: '3° SOM – ALARM + IA', file: 'audio/03-alarm-ia.mp3', description: 'Alarme + voz robotizada da máquina' },
      ]
    },

    // ============ CENA 3 – A CHEGADA AOS ANOS 90 ============
    {
      id: 'cena-3',
      number: 3,
      title: 'A CHEGADA AOS ANOS 90',
      meta: 'Roteiro: 5–6 min | Personagens: Yasmin, Lívia, Agatha, Manu, Assunção, Dutra, Heitor, João Marcus',
      description: 'Esquete anos 90: Domingo Legal, Faustão, Castelo Rá-Tim-Bum, Mamonas Assassinas, Raimundos, Copa de 94 e orelhão.',
      lines: [
        { type: 'direction', text: 'Os oito personagens estão reunidos, conversando descontraidamente. Uma música dos anos 90 toca ao fundo e diminui quando a conversa começa.' },
        { type: 'cue', cueIndex: 0 },
        { type: 'dialogue', character: 'YASMIN', text: 'Gente, vocês assistiram ao Domingo Legal no último domingo? Eu quase morri de rir com as atrações!' },
        { type: 'dialogue', character: 'LÍVIA', text: 'Domingo Legal? Ah, não! Domingão do Faustão é muito melhor!' },
        { type: 'dialogue', character: 'AGATHA', text: 'Vocês duas ainda discutem isso? Todo domingo é a mesma coisa! Mas, sinceramente, eu prefiro ver Castelo-Rá-Tim-Bum.' },
        { type: 'dialogue', character: 'MANU', text: 'Eu só quero saber quando vocês vão parar de discutir programa de televisão e começar a falar de coisa que realmente importa.' },
        { type: 'dialogue', character: 'ASSUNÇÃO', text: 'E o que seria mais importante do que a televisão?' },
        { type: 'dialogue', character: 'MANU', text: 'Música, obviamente! Vocês ouviram o último sucesso dos Mamonas Assassinas?' },
        { type: 'dialogue', character: 'DUTRA', text: 'Finalmente alguém falando de música boa! Os caras são simplesmente incríveis!' },
        { type: 'dialogue', character: 'HEITOR', text: 'Concordo! Não tem como ouvir Mamonas e ficar parado!' },
        { type: 'dialogue', character: 'JOÃO MARCUS', text: 'Vocês falam isso porque ainda não ouviram Raimundos! Aquilo sim é música!' },
        { type: 'dialogue', character: 'YASMIN', text: 'Ah, pronto! Começou a competição de bandas!' },
        { type: 'dialogue', character: 'LÍVIA', text: 'Eu fico com Mamonas! Pelo menos eles fazem todo mundo rir!' },
        { type: 'dialogue', character: 'JOÃO MARCUS', text: 'E quem disse que Raimundos não é bom? Vocês não entendem nada!' },
        { type: 'dialogue', character: 'AGATHA', text: 'Tá bom, tá bom! Cada um tem seu gosto. Mas acho que existe uma coisa com que todo mundo aqui concorda...' },
        { type: 'dialogue', character: 'MANU', text: 'O quê?' },
        { type: 'dialogue', character: 'ASSUNÇÃO', text: 'O Brasil é tetracampeão!' },
        { type: 'dialogue', character: 'HEITOR', text: 'AÍ SIM! Quatro vezes campeão do mundo!' },
        { type: 'dialogue', character: 'DUTRA', text: 'Aquela Copa de 94 foi histórica! A comemoração foi enorme!' },
        { type: 'dialogue', character: 'AGATHA', text: 'E pensar que já faz tanto tempo desde o último título...' },
        { type: 'dialogue', character: 'JOÃO MARCUS', text: 'Mas o importante é que a taça é nossa!' },
        { type: 'dialogue', character: 'YASMIN', text: 'E vocês lembram da festa? Era bandeira por todo lado, gente comemorando nas ruas...' },
        { type: 'dialogue', character: 'LÍVIA', text: 'Acho que nunca vi o Brasil tão unido por uma coisa!' },
        { type: 'dialogue', character: 'AGATHA', text: 'Bom, pelo menos até o próximo domingo, quando vocês vão voltar a discutir qual programa é melhor!' },
        { type: 'cue', cueIndex: 1 },
        { type: 'direction', text: 'Todos riem.' },
        { type: 'dialogue', character: 'MANU', text: 'E eu aposto que, daqui a pouco, vocês vão estar discutindo qual banda é melhor também!' },
        { type: 'dialogue', character: 'JOÃO MARCUS', text: 'Nesse caso, nem precisa discutir. Raimundos ganha!' },
        { type: 'dialogue', character: 'DUTRA', text: 'Sonha!' },
        { type: 'dialogue', character: 'AGATHA', text: 'Ei, fora de assunto, mas alguém tem uma ficha? Vamos fazer um trote naquele orelhão ali!' },
        { type: 'cue', cueIndex: 2 },
        { type: 'direction', text: 'Nessa hora, Valle dá um tapa fraco na Máquina, fazendo todos congelarem.' },
        { type: 'dialogue', character: 'VALLE', text: 'Ooo coisa chata, muda o disco aí.' },
        { type: 'cue', cueIndex: 3 },
        { type: 'direction', text: 'BARULHO DA MÁQUINA — transição para os anos 2000.' },
      ],
      cues: [
        { id: 'cue-90-musica', label: 'MÚSICA ANOS 90 (FUNDO)', file: 'audio/04-proibida-pra-mim.mp3', description: 'Charlie Brown Jr. – Proibida pra Mim (entrada dos anos 90)' },
        { id: 'cue-90-risadas', label: 'RISADAS', file: 'audio/05-risadas.mp3', description: 'Risadas – usar só se ninguém rir', optional: true, optionalHint: 'Usar só se ninguém rir. → para pular.' },
        { id: 'cue-90-telefone', label: 'SOM DE TELEFONE (ORELHÃO)', file: 'audio/05.1-som-telefone-orelhao.mp3', description: 'Efeito sonoro de telefone / orelhão após a fala da Agatha' },
        { id: 'cue-90-transicao', label: 'MACHINE SOUND (90→2000)', file: 'audio/07-machine-sound-transicao.mp3', description: 'Transição: máquina do tempo para anos 2000 (reaproveitado)', reused: true },
      ]
    },

    // ============ CENA 4 – A CHEGADA AOS ANOS 2000 ============
    {
      id: 'cena-4',
      number: 4,
      title: 'A CHEGADA AOS ANOS 2000',
      meta: 'Roteiro: 5 min | Personagens: Ana Ribeiro, Ana Ferraz, Anna Vik, Maria Julia, Madu/Maduh, Domingues, Enzo, Elisa',
      description: 'Esquete anos 2000: Capricho, Malhação, Meninas Malvadas, Rebelde (RBD), NX Zero e Orkut.',
      lines: [
        { type: 'direction', text: 'Seis personagens estão reunidos. Algumas meninas folheiam uma revista Capricho, enquanto outras conversam animadamente. Uma música dos anos 2000 toca ao fundo e diminui quando a conversa começa.' },
        { type: 'direction', text: 'Ana Ribeiro e Ferraz entram como se estivessem acabando de encerrar uma ligação.' },
        { type: 'cue', cueIndex: 0 },
        { type: 'dialogue', character: 'ANA RIBEIRO', text: 'Gente, vocês precisam ver quem saiu nessa última edição da Capricho!' },
        { type: 'dialogue', character: 'ANA FERRAZ', text: '(pega a revista da mão da Ribeiro) Quem?! Ai Meu Deus! É o Alexandre Slaviero, o Kiko de Malhação!' },
        { type: 'dialogue', character: 'MARIA JULIA', text: '(Vai para o lado das Anas) Sério?! Deixa eu ver!' },
        { type: 'dialogue', character: 'DOMINGUES', text: 'Falando em malhação, vocês estão acompanhando a novela? A Natasha acabou de sabotar a arrecadação da Letícia!' },
        { type: 'dialogue', character: 'ANA FERRAZ', text: 'Ai, eu vi! Que ódio! Essa menina nunca dá paz!' },
        { type: 'dialogue', character: 'ANNA VIK', text: 'Falando em meninas, vocês assistiram Meninas Malvadas? Eu estou obcecada por esse Filme!' },
        { type: 'dialogue', character: 'ELISA', text: 'Aquele das garotas populares? Sim! Nossa, eu adorei aquele filme, sério, é tão barro!' },
        { type: 'dialogue', character: 'ANA RIBEIRO', text: 'Barro? Pronto, só falta dizer que as quartas vocês usam rosa!' },
        { type: 'dialogue', character: 'ANNA VIK', text: 'Sua sorte é que hoje é quinta.' },
        { type: 'dialogue', character: 'ENZO', text: 'Nossa, como vocês conseguem transformar qualquer coisa em um acontecimento histórico? Gente, é só uma novela e um filme.' },
        { type: 'dialogue', character: 'ANA FERRAZ', text: 'Lá vem a versão beta do Linkin Park criticar.' },
        { type: 'dialogue', character: 'ENZO', text: 'Melhor isso do que pirar em uma novela que só tem intriga... É só olhar pra vocês que já vejo o exagero, é como nas músicas de rebelde!' },
        { type: 'dialogue', character: 'MADU', text: 'OPA! Não fala do meu rebelde. Se tocar "Sálvame", eu choro; se tocar "Nuestro Amor", eu danço; e se tocar "Rebelde", ninguém me segura!' },
        { type: 'dialogue', character: 'MARIA JULIA', text: '(Rindo) Sabe que eles não vão aparecer aqui só porque você está ouvindo o CD pela décima vez, né?' },
        { type: 'dialogue', character: 'MADDU', text: 'Nunca se sabe! Vai que o Mia aparece na porta? Eu já estou preparada!' },
        { type: 'dialogue', character: 'DOMINGUES', text: 'Amiga, chega, não vai colar, acho que o único que vai aparecer é o vizinho pedindo para você abaixar o volume!' },
        { type: 'dialogue', character: 'ENZO', text: 'Pelo menos eu tenho um gosto musical de verdade! Vocês já ouviram NX Zero? "Além de Mim" é muito melhor do que essas músicas de novela!' },
        { type: 'dialogue', character: 'MADUH', text: 'Ah, pronto! Agora isso vai virar competição!' },
        { type: 'dialogue', character: 'MARIA JULIA', text: 'Pior que eu já ouvi essa música, Enzo. Não vou mentir, é boa!' },
        { type: 'dialogue', character: 'ELISA', text: 'Sim! Nossa, até peguei um poster deles depois dessa música. Ficou tão barro!' },
        { type: 'dialogue', character: 'ANA RIBEIRO', text: 'Elisa, chega.' },
        { type: 'dialogue', character: 'ANNA VIK', text: 'Não vai rolar, amiga.' },
        { type: 'dialogue', character: 'ANA FERRAZ', text: 'Depois de toda essa confusão, eu vou indo. Preciso entrar no Orkut.' },
        { type: 'direction', text: 'Nessa hora, Gabriel dá um tapa fraco na Máquina, fazendo todos de 2000 congelarem.' },
        { type: 'dialogue', character: 'GABRIEL', text: 'Ah, que papo chato. Vamos tentar uma próxima década agora!!!' },
        { type: 'cue', cueIndex: 1 },
        { type: 'direction', text: 'BARULHO DE MÁQUINA / TROCA DE DÉCADA.' },
      ],
      cues: [
        { id: 'cue-2000-musica', label: 'MÚSICA ANOS 2000 (FUNDO)', file: 'audio/06-dias-melhores.mp3', description: 'Jota Quest – Dias Melhores (entrada dos anos 2000)' },
        { id: 'cue-2000-transicao', label: 'MACHINE SOUND (2000→2010)', file: 'audio/07-machine-sound-transicao.mp3', description: 'Transição: máquina do tempo para anos 2010' },
      ]
    },

    // ============ CENA 5 – ANOS 2010: A INFÂNCIA DE UMA GERAÇÃO ============
    {
      id: 'cena-5',
      number: 5,
      title: 'ANOS 2010 – A INFÂNCIA DE UMA GERAÇÃO',
      meta: 'Duração: 4–5 min | Personagens: Pietro, Gustavo, Thiago, Gabi X, Domingues, Mateus Lopes, Nicoly, Anthero + Gabriel e Valle',
      description: 'YouTubers, Carrossel, Funk, Copa 2014 (7x1 / gesto 67), Hand Spinner, Bottle Flip e Camaro Amarelo.',
      lines: [
        { type: 'direction', text: 'Os oito personagens estão reunidos. Alguns mexem nos celulares, outros conversam. Ao fundo, toca "Show das Poderosas", da Anitta. A música diminui.' },
        { type: 'cue', cueIndex: 0 },
        { type: 'dialogue', character: 'PIETRO', text: 'Mano, não aguento mais escola, queria ser youtuber.' },
        { type: 'dialogue', character: 'GUSTAVO', text: 'Seloko todo mundo quer! Gravar vídeos como o AuthenticGames..' },
        { type: 'dialogue', character: 'THIAGO', text: 'O Authentic é daora mas eu sou mais Rezende em mano! O bagulho é fazer uma casa dos Youtubers e viver jogando Mine.' },
        { type: 'dialogue', character: 'PIETRO', text: 'Nem me fale! Série de Minecraft é muito zika, todo mundo queria ter os MODS que eles usam nos vídeos!' },
        { type: 'dialogue', character: 'GABI X', text: 'Não vejo muito Youtube, mas eu AMO Carrossel. Eu chego da escola e vou direto para a TV, não perco um episódio! A Maria Joaquina é uma nojentinha.' },
        { type: 'dialogue', character: 'DOMINGUES', text: 'É verdade, mesmo assim eu queria estudar na Escola Mundial! Só tem aluno maluco naquela sala!' },
        { type: 'dialogue', character: 'MATEUS LOPES', text: 'O negócio é ouvir música, "Passinho do Volante", a melhor do ano. É só tocar essa música que ninguém fica parado!' },
        { type: 'direction', text: 'Começa a tocar "Passinho do Volante" (ah leleke leke leke). Mateus começa a dançar e os outros acompanham. A música diminui.' },
        { type: 'cue', cueIndex: 1 },
        { type: 'dialogue', character: 'NICOLY', text: 'Mano, funks tem que ter MC Kevinho e MC Livinho... Se quiser animar uma festa é só dar o play.' },
        { type: 'dialogue', character: 'GUSTAVO', text: 'Aquela lá "Hoje eu vou parar na gaiola"! Vish essa ninguém se segura!' },
        { type: 'dialogue', character: 'THIAGO', text: 'Exato mano kkk, mas mudando de assunto, vocês estão sabendo que o Brasil vai receber a Copa do Mundo?' },
        { type: 'dialogue', character: 'PIETRO', text: 'Oxi lógico, dessa vez a taça é nossa! Com o Neymar em campo, os cara não tem nem chance!' },
        { type: 'dialogue', character: 'GUSTAVO', text: 'Imagina ganhar uma Copa dentro de casa! Ia ser histórico!' },
        { type: 'dialogue', character: 'NICOLY', text: 'Vocês estão muito confiantes, depois toma uma goleada e eu quero só ver!' },
        { type: 'dialogue', character: 'ANTHERO', text: 'Ah, para! O Brasil não perderia de goleada tipo seis ou sete gols nem se tentasse!' },
        { type: 'direction', text: 'VALLE olha para GABRIEL, faz uma expressão irônica e levanta as mãos fazendo o gesto do 67.' },
        { type: 'cue', cueIndex: 2 },
        { type: 'dialogue', character: 'GABRIEL', text: '(Segurando o riso) É... eu não teria tanta certeza disso, se vocês soubessem... O famoso 7x1 ainda vai deixar muita gente traumatizada!' },
        { type: 'dialogue', character: 'ANTHERO', text: 'Como assim?' },
        { type: 'dialogue', character: 'GABRIEL', text: 'Digamos que vocês ainda vão conhecer um dos dias mais tristes da história do futebol brasileiro.' },
        { type: 'dialogue', character: 'ANTHERO', text: 'Pera aí... O BRASIL VAI PERDER?! E de 7 a 1 ainda??' },
        { type: 'dialogue', character: 'TODOS', text: 'O QUÊ?!' },
        { type: 'dialogue', character: 'MATEUS LOPES', text: '(Desconfiado) Pera, pera... quem são vocês dois mesmo? Desde que chegaram estão falando umas coisas muito estranhas!' },
        { type: 'dialogue', character: 'VALLE', text: 'Nós? Ah... somos encanadores! Viemos consertar um vazamento!' },
        { type: 'dialogue', character: 'GABRIEL', text: 'Isso! Um vazamento na... máquina do tempo! Quer dizer, no encanamento!' },
        { type: 'dialogue', character: 'PIETRO', text: 'KKKKK, que encanador estranho!' },
        { type: 'dialogue', character: 'GABI X', text: 'Esquece isso, eles só estão tentando chamar atenção. Olha isso! (Mostra o braço.) Comprei a base para fazer as pulseirinhas de elástico. Eu tenho um monte, só que minha mãe tá louca com tanta borrachinha pelo chão!' },
        { type: 'dialogue', character: 'NICOLY', text: 'Nossa que bagunça kkk, meu Hand Spinner não dá trabalho, acho que ter um é quase lei né! Até na sala eu brinco, só pra relaxar!' },
        { type: 'direction', text: 'Alguém pega um spinner e começa a girar.' },
        { type: 'dialogue', character: 'DOMINGUES', text: 'E o desafio da garrafa! Quem consegue fazer?' },
        { type: 'dialogue', character: 'THIAGO', text: 'Opa, eu!' },
        { type: 'direction', text: 'Thiago tenta fazer o Bottle Flip e erra. Todos riem. Se ele acertar, comemoramos fazendo o dab.' },
        { type: 'cue', cueIndex: 3 },
        { type: 'direction', text: '⚡ Jonas: coloque a música do desafio da garrafa. Se acertar, deixa tocar. Se errar, corta e coloca música de fracasso.' },
        { type: 'cue', cueIndex: 4 },
        { type: 'dialogue', character: 'GUSTAVO', text: 'KKKKK, nossa você é bizarro mano, muito feio!' },
        { type: 'dialogue', character: 'GABI X', text: 'Gente, chega! Vamos logo! Daqui a pouco começa Carrossel!' },
        { type: 'dialogue', character: 'THIAGO', text: 'Isso, bora que saiu vídeo novo no canal do Rezende!' },
        { type: 'direction', text: 'Começa a tocar "Camaro Amarelo", de Munhoz & Mariano. Os personagens saem dançando e fazendo a coreografia.' },
        { type: 'cue', cueIndex: 5 },
        { type: 'dialogue', character: 'GABRIEL', text: '(Aliviado) Ufa! Essa foi por pouco!' },
        { type: 'dialogue', character: 'VALLE', text: 'Ainda bem que ninguém perguntou de onde a gente veio. Acho que já falamos demais!' },
        { type: 'dialogue', character: 'GABRIEL', text: 'Pelo menos conseguimos sair sem estragar a infância de ninguém!' },
        { type: 'direction', text: 'Gabriel dá um suspiro, anda pelo palco.' },
        { type: 'cue', cueIndex: 6 },
        { type: 'direction', text: 'MÚSICA DE TRANSIÇÃO / MÁQUINA FAZENDO BIPE.' },
      ],
      cues: [
        { id: 'cue-11', label: 'SHOW DAS PODEROSAS (ANITTA)', file: 'audio/08-show-das-poderosas.mp3', description: 'Anitta – Show das Poderosas' },
        { id: 'cue-12', label: 'PASSINHO DO VOLANTE', file: 'audio/09-passinho-do-volante.mp3', description: 'Passinho do Volante — ah leleke leke leke (editado)' },
        { id: 'cue-13', label: 'AURA (GESTO 67)', file: 'audio/10-aura.mp3', description: 'Som de Aura (gesto do 67)', optional: true, optionalHint: 'Opcional para o gesto do 67. → para pular.' },
        { id: 'cue-14', label: 'WATER BOTTLE CHALLENGE', file: 'audio/11-water-bottle-challenge.mp3', description: 'Música do desafio da garrafa' },
        { id: 'cue-14-1', label: 'FAAH (FRACASSO)', file: 'audio/12-faah-fracasso.mp3', description: 'Som de fracasso – usar se ERRAR o Bottle Flip', optional: true, optionalHint: 'Usar só se ERRAR o Bottle Flip. → para pular.' },
        { id: 'cue-15', label: 'CAMARO AMARELO', file: 'audio/13-camaro-amarelo.mp3', description: 'Munhoz & Mariano – Camaro Amarelo (saída)' },
        { id: 'cue-16', label: 'MACHINE SOUND (BIPE)', file: 'audio/14-machine-sound-bipe.mp3', description: 'Transição: máquina fazendo bipe' },
      ]
    },

    // ============ CENA 6 – GINCANAS ============
    {
      id: 'cena-6',
      number: 6,
      title: 'GINCANAS',
      meta: 'Show do Milhão (10 min) e Qual é a música? (10 min)',
      description: 'Momento de gincanas e brincadeiras com o público.',
      lines: [
        { type: 'direction', text: 'Gincana 1: Show do Milhão (10 minutos).' },
        { type: 'cue', cueIndex: 0 },
        { type: 'cue', cueIndex: 1 },
        { type: 'direction', text: 'Gincana 2: Qual é a música? (10 minutos) — trechos prontos:' },
        { type: 'cue', cueIndex: 2 },
        { type: 'cue', cueIndex: 3 },
        { type: 'cue', cueIndex: 4 },
        { type: 'cue', cueIndex: 5 },
        { type: 'cue', cueIndex: 6 },
        { type: 'cue', cueIndex: 7 },
      ],
      cues: [
        { id: 'cue-show-milhao-abertura', label: 'SHOW DO MILHÃO – TEMA DE ABERTURA', file: 'audio/gincana-show-do-milhao-abertura.mp3', description: 'Tema de abertura completo do Show do Milhão' },
        { id: 'cue-show-milhao-perguntas', label: 'SHOW DO MILHÃO – SELEÇÃO DE PERGUNTAS', file: 'audio/gincana-show-do-milhao-perguntas.mp3', description: 'Trilha de seleção de perguntas (Show do Milhão)' },
        { id: 'cue-gincana-1', label: 'GINCANA 1 – MAMONAS ASSASSINAS', file: 'audio/gincana-01-mamonas-assassinas.mp3', description: 'Trecho 1 – Qual é a música?' },
        { id: 'cue-gincana-2', label: 'GINCANA 2 – QUERO SER FELIZ TAMBÉM', file: 'audio/gincana-02-quero-ser-feliz-tambem.mp3', description: 'Trecho 2 – Qual é a música?' },
        { id: 'cue-gincana-3', label: 'GINCANA 3 – AINDA GOSTO DELA', file: 'audio/gincana-03-ainda-gosto-dela.mp3', description: 'Trecho 3 – Qual é a música?' },
        { id: 'cue-gincana-4', label: 'GINCANA 4 – VOCÊ CHEGOU', file: 'audio/gincana-04-voce-chegou.mp3', description: 'Trecho 4 – Qual é a música?' },
        { id: 'cue-gincana-5', label: 'GINCANA 5 – SHOW DAS PODEROSAS', file: 'audio/gincana-05-show-das-poderosas.mp3', description: 'Trecho 5 – Qual é a música?' },
        { id: 'cue-gincana-6', label: 'GINCANA 6 – ZÓIO DE LULA', file: 'audio/gincana-06-zoio-de-lula.mp3', description: 'Trecho 6 – Qual é a música?' },
      ]
    },

    // ============ CENA 7 – TESTE PARA 2015 ============
    {
      id: 'cena-7',
      number: 7,
      title: 'AJUSTE PARA 2015',
      meta: 'Personagens: Gabriel e Valle',
      description: 'Gabriel e Valle ajustam a máquina para tentar viajar para 2015.',
      lines: [
        { type: 'dialogue', character: 'GABRIEL', text: 'Acho que já dá pra voltarmos aos testes, não?' },
        { type: 'dialogue', character: 'VALLE', text: 'E se a gente ajustasse a máquina pra tipo... 2015?' },
        { type: 'dialogue', character: 'GABRIEL', text: 'Vamos tentar? O que será que aconteceu neste ano?' },
        { type: 'cue', cueIndex: 0 },
        { type: 'direction', text: 'MÚSICA DE TRANSIÇÃO / MÁQUINA FAZENDO BIPE.' },
      ],
      cues: [
        { id: 'cue-c7-bipe', label: 'MACHINE SOUND (BIPE)', file: 'audio/14-machine-sound-bipe.mp3', description: 'Transição: máquina fazendo bipe (reaproveitado)', reused: true },
      ]
    },

    // ============ CENA 8 – RETORNO E PARTE 2 TEATRO ============
    {
      id: 'cena-8',
      number: 8,
      title: 'RETORNO – ATUALIDADE & PARTE 2 TEATRO',
      meta: 'Personagens: Valle e Gabriel',
      description: 'Valle e Gabriel retornam assustados, toca música de 2010/2015 e ajustam novamente para 2015.',
      lines: [
        { type: 'direction', text: 'Valle e Gabriel entram correndo, olhando ao redor, assustados.' },
        { type: 'dialogue', character: 'VALLE', text: 'Ah, não! Eu me recuso! A gente voltou para os anos 2010 de novo?!' },
        { type: 'dialogue', character: 'GABRIEL', text: 'Claro que não, estamos na atualidade! Acho que a máquina do tempo está precisando de manutenção... ou de um técnico que saiba o que está fazendo!' },
        { type: 'dialogue', character: 'VALLE', text: 'Ótimo! Mais uma década, mais confusão e eu ainda nem recebi hora extra por isso!' },
        { type: 'dialogue', character: 'GABRIEL', text: 'Bom, já que não temos escolha, vamos chamar eles. Pelo menos não vou passar vergonha sozinho!' },
        { type: 'direction', text: 'PARTE 2 TEATRO' },
        { type: 'dialogue', character: 'GABRIEL', text: 'Ufa, descansei, acho que já dá pra voltarmos aos testes, não?' },
        { type: 'dialogue', character: 'VALLE', text: 'E se a gente ajustasse a máquina pra tipo... 2015?' },
        { type: 'dialogue', character: 'GABRIEL', text: 'Vamos tentar? O que será que aconteceu neste ano?' },
        { type: 'cue', cueIndex: 0 },
        { type: 'cue', cueIndex: 1 },
        { type: 'direction', text: 'MÚSICA DE TRANSIÇÃO / TIME MACHINE + SOM: SINAL/SIRENE DA ESCOLA.' },
      ],
      cues: [
        { id: 'cue-c8-bipe', label: 'TIME MACHINE SOUND', file: 'audio/14-machine-sound-bipe.mp3', description: 'Transição da máquina do tempo (reaproveitado)', reused: true, optional: true, optionalHint: 'Opcional se já tocou na cena anterior. → para pular.' },
        { id: 'cue-c8-sirene', label: 'SINAL / SIRENE DA ESCOLA', file: 'audio/15-sirene-escolar.mp3', description: 'Sinal/sirene da escola' },
      ]
    },

    // ============ CENA 9 – BLOCO 1: 2015 (INFÂNCIA) ============
    {
      id: 'cena-9',
      number: 9,
      title: 'BLOCO 1: 2015 (INFÂNCIA)',
      meta: 'Elenco: Paula, Mônica, Luiz, Monique, Vinicius, Simeia, Miguel, Ricardo, Vicky, Enzo, Rafael T., Felipe, Sarah | Prof.: Camila Bruni',
      description: 'Crianças entram em fila com a professora Camila Bruni e sentam em círculo com seus brinquedos.',
      lines: [
        { type: 'direction', text: 'Entram em fila com a professora Camilla Bruni e sentam em círculo com seus brinquedos. Ela começa a contar uma história.' },
        { type: 'dialogue', character: 'CAMILA BRUNI', text: 'Era uma vez uma turma que ainda não imaginava tudo o que ia viver... Mas que hoje só quer saber de brincar!' },
        { type: 'dialogue', character: 'PAULA', text: '(Mostrando seu brinquedo) Olha o meu! Quem quer ver?' },
        { type: 'dialogue', character: 'LUIZ', text: 'Deixa-me ver, Deixa eu ver! O meu também é legal sabia!' },
        { type: 'dialogue', character: 'MIGUEL', text: 'Ei, não empurra! Sentem direitinho senão a Adriana não continua a história.' },
        { type: 'dialogue', character: 'SIMEIA', text: '(Sussurrando para Mônica) Você acha que a gente vai ser amigo até o fim da escola?' },
        { type: 'dialogue', character: 'RAFAEL T.', text: '(Rindo) Claro, ué! Até virarmos adultos gigantes!' },
        { type: 'dialogue', character: 'ENZO', text: '(Fingindo ser super-herói ou narrando a brincadeira) Atenção, pessoal! A missão de hoje é não deixar ninguém fora da roda!' },
        { type: 'direction', text: '(TODOS RIEM)' },
        { type: 'direction', text: 'Monique, Vinícius, Simeia, Ricardo, Rafael T. e Felipe reagem à história da professora e interagem com os brinquedos, trocando falas curtas de infância.' },
        { type: 'cue', cueIndex: 0 },
        { type: 'direction', text: 'Gabriel e Valle observam de lado / toca uma música da novela Carrossel.' },
        { type: 'dialogue', character: 'GABRIEL', text: 'Acho que essa cena está muito fofinha. E se a gente tentasse ver o que acontece daqui 5 anos?' },
        { type: 'cue', cueIndex: 1 },
        { type: 'direction', text: 'MÚSICA DE TRANSIÇÃO / MÁQUINA FAZENDO BIPE.' },
      ],
      cues: [
        { id: 'cue-carrossel', label: 'ABERTURA CARROSSEL', file: 'audio/16-abertura-carrossel.mp3', description: 'Abertura da novela Carrossel' },
        { id: 'cue-trans-2015-2020', label: 'TIME MACHINE SOUND (2015→2020)', file: 'audio/14-machine-sound-bipe.mp3', description: 'Transição da máquina do tempo para 2020 (reaproveitado)', reused: true },
      ]
    },

    // ============ CENA 10 – BLOCO 2: 2020 — PANDEMIA ============
    {
      id: 'cena-10',
      number: 10,
      title: 'BLOCO 2: 2020 — PANDEMIA',
      meta: 'Elenco: Eduardo, Helô, Giovana, Laisla, Letícia Caristo, Letícia R., Gustavo, Lucas, José, Pedro G, João Lucas, Adrian, Andrew, Pedro P., Matheus',
      description: 'Grupo de 2020 usando máscaras simulando aulas remotas, internet caindo e a piada do Lucas Sola.',
      lines: [
        { type: 'direction', text: 'Crianças saem de cena; entra o grupo de 2020 usando máscaras, simulando o clima das aulas remotas / distanciamento.' },
        { type: 'dialogue', character: 'EDUARDO', text: '(Ajustando a máscara / "entrando na chamada") Alô? Vocês estão me ouvindo? Tá mutado ou tá indo?' },
        { type: 'dialogue', character: 'HELÔ', text: 'Tá dando pra ouvir sim! Só que o áudio do Pedro tá cortando de novo.' },
        { type: 'dialogue', character: 'PEDRO J', text: '(Fazendo gesto de "travou") Gente, minha internet caiu bem na hora da chamada!' },
        { type: 'dialogue', character: 'GIOVANA', text: 'Alguém anotou o que a professora passou? Eu perdi metade da explicação.' },
        { type: 'dialogue', character: 'LAISLA', text: 'Eu anotei, depois eu mando no grupo. Mas alguém viu quem tá com a câmera ligada?' },
        { type: 'dialogue', character: 'LETÍCIA CARISTO', text: 'Só a gente mesmo, o resto tá tudo com a tela preta.' },
        { type: 'dialogue', character: 'LETÍCIA R.', text: '(Apontando para a tela/grupo) Espera... quem é esse aluno aí que não fala nada? Quase nem liga a câmera?' },
        { type: 'dialogue', character: 'GUSTAVO', text: '(Olhando fixo) Ué... quem é esse aluno? (Pausa cômica) É o Lucas Sola!' },
        { type: 'dialogue', character: 'ALGUÉM IMITANDO O LUCAS', text: '(voz imitando) Tô aqui, gente! Só tava prestando atenção... juro!' },
        { type: 'dialogue', character: 'ADRIAN', text: 'Ha! Alguém acredita nesse cara?' },
        { type: 'direction', text: 'João Lucas, Andrew, Pedro P. e Matheus reagem à piada do Lucas Sola com risos, comentários sobre aula online ou "tá no mudo".' },
        { type: 'cue', cueIndex: 0 },
        { type: 'direction', text: 'Gabriel e Valle observam a cena.' },
        { type: 'dialogue', character: 'GABRIEL', text: 'Nossa, tô olhando aqui nesta sala, parece uma galera que eu conheço.' },
        { type: 'dialogue', character: 'VALLE', text: 'Verdade, aquele não era o José?' },
        { type: 'dialogue', character: 'GABRIEL', text: 'Alguma coisa tá meio estranha, né...' },
        { type: 'dialogue', character: 'VALLE', text: 'Vamos tentar andar mais uns anos...' },
        { type: 'dialogue', character: 'GABRIEL', text: 'Vai que a gente se encontre no meio do caminho, né..' },
        { type: 'cue', cueIndex: 1 },
        { type: 'direction', text: 'MÚSICA DE TRANSIÇÃO / MÁQUINA FAZENDO BIPE.' },
      ],
      cues: [
        { id: 'cue-pandemia-risadas', label: 'RISADAS (LUCAS SOLA)', file: 'audio/05-risadas.mp3', description: 'Risadas da turma pela piada do Lucas Sola (reaproveitado)', optional: true, optionalHint: 'Usar só se necessário reforçar a piada. → para pular.', reused: true },
        { id: 'cue-trans-2020-2026', label: 'MACHINE SOUND (2020→2026)', file: 'audio/14-machine-sound-bipe.mp3', description: 'Transição: máquina fazendo bipe para 2026 (reaproveitado)', reused: true },
      ]
    },

    // ============ CENA 11 – BLOCO 3: 2026 — O TERCEIRÃO E O SHOWRAU ============
    {
      id: 'cena-11',
      number: 11,
      title: 'BLOCO 3: 2026 — O TERCEIRÃO E O SHOWRAU',
      meta: 'Elenco: João Miguel, Fernando, Quidiquimo',
      description: 'Chegada a 2026 e abertura da sequência de apresentações da escola.',
      lines: [
        { type: 'direction', text: 'Entram João Miguel, Fernando e Quidiquimo marcando a chegada a 2026.' },
        { type: 'dialogue', character: 'JOÃO MIGUEL', text: 'Olha só onde a gente veio parar... 2026 passou voando!' },
        { type: 'dialogue', character: 'FERNANDO', text: 'Parece que foi ontem que a gente entrou aqui no SESI, e olha só, já estamos indo embora.' },
        { type: 'dialogue', character: 'QUIDIQUIMO', text: 'E olha como o tempo voou. Nosso terceirão chegou, passou e agora já estamos no nosso Showrau.' },
        { type: 'dialogue', character: 'JOÃO MIGUEL', text: 'Chegou a hora de mostrar o que essa turma construiu até aqui.' },
        { type: 'dialogue', character: 'FERNANDO', text: 'Bora começar as apresentações da turma!' },
        { type: 'direction', text: 'Começam as apresentações (lista completa logo abaixo). Ao final das apresentações, toca a transição da máquina:' },
        { type: 'cue', cueIndex: 0 },
      ],
      cues: [
        { id: 'cue-pos-apres-bipe', label: 'MACHINE SOUND (PÓS-APRESENTAÇÕES)', file: 'audio/14-machine-sound-bipe.mp3', description: 'Transição após as apresentações para a Conclusão (reaproveitado)', reused: true },
      ]
    },

    // ============ CENA 12 – CONCLUSÃO ============
    {
      id: 'cena-12',
      number: 12,
      title: 'CONCLUSÃO',
      meta: 'Personagens: Gabriel e Valle',
      description: 'Gabriel e Valle encerram a viagem no tempo e se despedem do Ensino Médio.',
      lines: [
        { type: 'dialogue', character: 'GABRIEL', text: '(olhando para o painel/relógio da máquina com cara de surpresa) Valle… olha o marcador. Depois de passar pelos anos 90, 2000, 2010 e assistir a tudo isso aqui… acho que a nossa máquina finalmente estabilizou.' },
        { type: 'dialogue', character: 'VALLE', text: '(sorrindo, olhando para a plateia e para os colegas) É porque a gente chegou no destino final, Gabriel: o agora. A viagem no tempo foi incrível, rendeu boas risadas e muita história, mas chegou a hora de desligar os motores.' },
        { type: 'dialogue', character: 'GABRIEL', text: 'É hora de dizer tchau para essa viagem… e dizer tchau para a escola também. O Ensino Médio chegou ao fim, mas as memórias que a gente criou aqui vão com a gente para qualquer futuro.' },
        { type: 'dialogue', character: 'VALLE', text: 'Missão cumprida! Obrigado por embarcarem com a gente nessa jornada. Valeu, Ensino Médio!' },
      ],
      cues: []
    },

    // ============ CENA 13 – FINAL ============
    {
      id: 'cena-13',
      number: 13,
      title: 'FINAL – DISCURSO, KARAOKÊS & CHALLENGE',
      meta: 'Maduh e Gabi, Aquarela (3°B), Tempo Perdido (3°A), Terceirões Challenge (Faded), Ana Gatti',
      description: 'Encerramento com discurso do 3°A, apresentações das turmas 3°B e 3°A, Terceirões Challenge e quadro final com Ana Gatti.',
      lines: [
        { type: 'direction', text: '3° A – Discurso Maduh e Gabi' },
        { type: 'cue', cueIndex: 0 },
        { type: 'direction', text: '3° B – Apresentação de turma – Aquarela (karaokê)' },
        { type: 'cue', cueIndex: 1 },
        { type: 'direction', text: '3° A – Apresentação de turma – Tempo Perdido (karaokê)' },
        { type: 'cue', cueIndex: 2 },
        { type: 'direction', text: 'TERCEIRÕES CHALLENGE – Música “FADED” – Alan Walker (64 cadeiras, lousa)' },
        { type: 'direction', text: 'ANA GATTI: Enquanto os alunos estão congelados, dois alunos entram e colocam a lousa na sala; ela escreve: 03/12/2026 “Bom dia! / Hoje: É o último dia de aula no SESI”.' },
      ],
      cues: [
        { id: 'cue-aquarela', label: 'AQUARELA – 3°B', file: 'audio/17-aquarela-3b.mp3', description: 'Aquarela – 3°B (nova versão)' },
        { id: 'cue-tempo-perdido', label: 'TEMPO PERDIDO – KARAOKÊ (3°A)', file: 'audio/18-tempo-perdido-karaoke.mp3', description: 'Legião Urbana – Tempo Perdido (Karaokê 3°A)' },
        { id: 'cue-challenge-faded', label: 'TERCEIRÕES CHALLENGE – FADED', file: 'audio/19-challenge-faded.mp3', description: 'Alan Walker – Faded (Terceirões Challenge)' },
      ]
    },
  ],

  // ============ APRESENTAÇÕES (ORDEM ATUALIZADA) ============
  presentations: [
    {
      id: 'apres-geral',
      turma: 'ORDEM DAS APRESENTAÇÕES',
      items: [
        { id: 'p-1', turma: '9° A', name: 'Marília (Tocar) & Alice de Araújo (Bateria) – Zombie', type: 'Música', duration: '', file: '', needs: 'Bateria, microfone c/ pedestal, 2 cadeiras, violão da Helo, amplificador' },
        { id: 'p-1b', turma: '9° B', name: 'Cosplay (Mortal Kombat – Techno Syndrome)', type: 'Cosplay', duration: '', file: 'audio/apres-9b-cosplay-mortal-kombat.mp3', needs: '' },
        { id: 'p-2', turma: 'PROF.', name: 'Nilceia – Poesia', type: 'Poesia', duration: '', file: '', needs: 'Impressão e microfone' },
        { id: 'p-3', turma: 'PROF.', name: 'Marlon, Felipe e Gabi – Tocar (Nutshell)', type: 'Música', duration: '', file: '', needs: 'Violão elétrico e microfone' },
        { id: 'p-4', turma: '1° A', name: 'Gabriel + Dennys + Clemilson e GabX (3°A) – Violão (Laranjeiras)', type: 'Música', duration: '', file: '', needs: 'Teclado, violões do Gabriel e Dennys, 2 amplificadores, microfone' },
        { id: 'p-5', turma: '1° B', name: 'Rafael – Poesia', type: 'Poesia', duration: '', file: '', needs: 'Microfone e poema impresso' },
        { id: 'p-6', turma: '1° B', name: 'Melissa – Desenho', type: 'Desenho', duration: '', file: '', needs: '' },
        { id: 'p-7', turma: 'PROF.', name: 'Adolfo – Violino', type: 'Música', duration: '', file: '', needs: 'Amplificador e microfone' },
        { id: 'p-8', turma: '2° A', name: 'Rafaela + Joana – Canto (Oração)', type: 'Canto', duration: '', file: 'audio/apres-rafaela-joana-oracao.mp3', needs: 'Violão escola, pedestal c/ microfone, cadeira' },
        { id: 'p-9', turma: '2° A', name: 'Gabriel – Beatbox', type: 'Beatbox', duration: '', file: '', needs: 'Microfone' },
        { id: 'p-10', turma: '2° A', name: 'Pedro P – Guitarra e canto (vai trazer pen drive)', type: 'Música', duration: '', file: '', needs: 'Guitarra do Pedro, microfone c/ pedestal, pen drive' },
        { id: 'p-11', turma: '2° A', name: 'Isabela – Dança (Maria da Vila Matilde)', type: 'Dança', duration: '', file: 'audio/apres-isabela-maria-da-vila-matilde.mp3', needs: '' },
        { id: 'p-12', turma: 'PROF.', name: 'Marcela – Cantar (Admirável Chip Novo – Pitty)', type: 'Canto', duration: '', file: 'audio/apres-marcela-admiravel-chip-novo.mp3', needs: 'Microfone' },
        { id: 'p-13', turma: '3° A', name: 'Valle – Poema', type: 'Poema', duration: '', file: '', needs: 'Microfone' },
        { id: 'p-14', turma: '3° A', name: 'Agatha – Poema', type: 'Poema', duration: '', file: '', needs: 'Microfone' },
        { id: 'p-15', turma: '3° A', name: 'Gabi – Cantar (One and Only – playback)', type: 'Canto', duration: '', file: 'audio/apres-gabi-one-and-only.mp3', needs: 'Microfone' },
        { id: 'p-16', turma: '3° B', name: 'Andrew, Rafael F. e Matheus – Música (Fallen Down)', type: 'Música', duration: '4 min', file: '', needs: '3 cadeiras, 3 estantes' },
        { id: 'p-17', turma: '3° B', name: 'Luiz e Monique – Poema', type: 'Poema', duration: '4 min', file: '', needs: 'Microfone' },
        { id: 'p-18', turma: '3° B', name: 'Heloísa – Violão', type: 'Violão', duration: '', file: '', needs: 'Violão da Helo, 1 estante' },
        { id: 'p-19', turma: '3° B', name: 'Adrian e Enzo – Poema', type: 'Poema', duration: '3 min', file: '', needs: 'Microfone' },
        { id: 'p-20', turma: '3° B', name: 'Gabi e Rafifa – Cantar (Linha do Equador)', type: 'Canto', duration: '', file: 'audio/apres-gabi-rafifa-linha-do-equador.mp3', needs: 'Microfone' },
        { id: 'p-21', turma: '3° B', name: 'Ricardo, Miguel, Monteiro, Fernando, Pedro, Eduardo, José e Rafael T. – Poema', type: 'Poema', duration: '5 min', file: '', needs: 'Microfone' },
        { id: 'p-22', turma: '3° B', name: 'Siméia e Letícia – Qual é a música? (5 músicas)', type: 'Jogo Musical', duration: '10 min', file: '', needs: '1 mesa e 6 cadeiras' },
        { id: 'p-23', turma: '3° B', name: 'João Miguel – Dança (Worlds 2026 K/DA)', type: 'Dança', duration: '5 min', file: 'audio/apres-joao-miguel-danca.mp3', needs: '' },
        { id: 'p-24', turma: '3° B', name: 'Paula – Carta Aberta', type: 'Carta Aberta', duration: '3 min', file: '', needs: 'Microfone' },
        { id: 'p-25', turma: '3° B', name: 'Sola – Poema', type: 'Poema', duration: '3 min', file: '', needs: '' },
        { id: 'p-26', turma: '3° B', name: 'Apresentação de turma – Aquarela', type: 'Música', duration: '', file: 'audio/17-aquarela-3b.mp3', needs: 'Karaokê' },
        { id: 'p-27', turma: '3° A', name: 'Apresentação de turma – Tempo Perdido', type: 'Karaokê', duration: '', file: 'audio/18-tempo-perdido-karaoke.mp3', needs: 'Karaokê' },
        { id: 'p-28', turma: 'TERCEIRÕES', name: 'Terceirões Challenge – Faded (Alan Walker)', type: 'Desafio', duration: '', file: 'audio/19-challenge-faded.mp3', needs: '64 cadeiras, lousa' },
      ]
    },
  ]
};

// ========== SAFE HTML ESCAPING ==========
function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// ========== PERSISTENCE (localStorage + IndexedDB) ==========
const STORAGE_KEY = 'showrau2026_3em_edits_v7';
const IDB_NAME = 'showrau2026_audio_db';
const IDB_STORE = 'files';

function loadMetaEdits() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { removedCueIds: [], replacedCues: {}, customCues: {}, cueVolumes: {}, cueFades: {}, presReplaced: {}, removedPresAudioIds: [], customPresItems: [] };
    const parsed = JSON.parse(raw);
    return {
      removedCueIds: Array.isArray(parsed.removedCueIds) ? parsed.removedCueIds : [],
      replacedCues: parsed.replacedCues || {},
      customCues: parsed.customCues || {},
      cueVolumes: parsed.cueVolumes || {},
      cueFades: parsed.cueFades || {},
      presReplaced: parsed.presReplaced || {},
      removedPresAudioIds: Array.isArray(parsed.removedPresAudioIds) ? parsed.removedPresAudioIds : [],
      customPresItems: Array.isArray(parsed.customPresItems) ? parsed.customPresItems : [],
    };
  } catch {
    return { removedCueIds: [], replacedCues: {}, customCues: {}, cueVolumes: {}, cueFades: {}, presReplaced: {}, removedPresAudioIds: [], customPresItems: [] };
  }
}

function saveMetaEdits() {
  try {
    const removedCueIds = [];
    const replacedCues = {};
    const customCues = {};
    const cueVolumes = {};
    const cueFades = {};

    for (const scene of SHOW_DATA.scenes) {
      for (const cue of scene.cues) {
        if (cue.removed) removedCueIds.push(cue.id);
        if (cue.replaced) {
          replacedCues[cue.id] = { file: cue.file, label: cue.label };
        }
        if (typeof cue.defaultVolume === 'number') {
          cueVolumes[cue.id] = cue.defaultVolume;
        }
        if (cue.fadeIn || cue.fadeOut) {
          cueFades[cue.id] = { fadeIn: Boolean(cue.fadeIn), fadeOut: Boolean(cue.fadeOut) };
        }
      }
      if (scene.customCues && scene.customCues.length > 0) {
        customCues[scene.id] = scene.customCues.map(c => ({
          id: c.id,
          label: c.label,
          description: c.description,
          file: c.file,
          fadeIn: Boolean(c.fadeIn),
          fadeOut: Boolean(c.fadeOut),
          optional: Boolean(c.optional),
          defaultVolume: typeof c.defaultVolume === 'number' ? c.defaultVolume : null,
          custom: true,
        }));
      }
    }

    const presReplaced = {};
    const removedPresAudioIds = [];
    const customPresItems = [];

    for (const pres of SHOW_DATA.presentations) {
      for (const item of pres.items) {
        if (item.custom) {
          customPresItems.push({ ...item, turma: pres.turma, presId: pres.id });
        } else if (item.replaced) {
          presReplaced[item.id] = item.file;
        } else if (item.audioRemoved) {
          removedPresAudioIds.push(item.id);
        }
      }
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      removedCueIds,
      replacedCues,
      customCues,
      cueVolumes,
      cueFades,
      presReplaced,
      removedPresAudioIds,
      customPresItems,
    }));
  } catch (e) {
    console.warn('Não foi possível salvar metadados no localStorage:', e);
  }
}

function openAudioDB() {
  return new Promise((resolve, reject) => {
    if (!window.indexedDB) return reject(new Error('IndexedDB indisponível'));
    const req = indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(IDB_STORE)) {
        db.createObjectStore(IDB_STORE);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function idbSet(key, blob) {
  try {
    const db = await openAudioDB();
    return new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).put(blob, key);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    });
  } catch {
    return false;
  }
}

async function idbGet(key) {
  try {
    const db = await openAudioDB();
    return new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).get(key);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

async function idbDelete(key) {
  try {
    const db = await openAudioDB();
    return new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).delete(key);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    });
  } catch {
    return false;
  }
}

async function idbClearAll() {
  try {
    const db = await openAudioDB();
    return new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).clear();
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    });
  } catch {
    return false;
  }
}

// ========== BUILD FLAT CUE LIST ==========
function buildFlatCueList() {
  const list = [];
  for (const scene of SHOW_DATA.scenes) {
    const allSceneCues = [...scene.cues, ...(scene.customCues || [])];
    for (const cue of allSceneCues) {
      if (cue.removed) continue;
      list.push({ ...cue, sceneId: scene.id, sceneTitle: scene.title });
    }
  }
  return list;
}

// ========== APP STATE ==========
const state = {
  activeTab: 'roteiro',
  currentCueIndex: 0,
  isPlaying: false,
  isPaused: false,
  isFading: false,
  isFadingIn: false,
  fadeInterval: null,
  cues: [],
  audioElements: {},
  objectUrls: {},
  presAudioElements: {},
  presObjectUrls: {},
  activePresAudio: null,
  activePresId: null,
  isPresPaused: false,
  volume: 0.8,
  activeAudio: null,
};

// ========== AUDIO HELPERS ==========
function createCueAudio(src, cueId) {
  if (state.objectUrls[cueId] && state.objectUrls[cueId] !== src) {
    URL.revokeObjectURL(state.objectUrls[cueId]);
    delete state.objectUrls[cueId];
  }
  if (src.startsWith('blob:')) {
    state.objectUrls[cueId] = src;
  }

  const audio = new Audio(src);
  audio.preload = 'metadata';
  audio.volume = state.volume;
  audio.addEventListener('ended', () => onAudioEnded(cueId));
  audio.addEventListener('timeupdate', () => {
    if (state.activeAudio === audio) updateProgress(audio);
  });
  audio.addEventListener('error', (e) => {
    console.warn(`Erro ao carregar áudio (${cueId}): ${src}`, e);
  });
  state.audioElements[cueId] = audio;
  return audio;
}

function createPresAudio(src, presItemId) {
  if (state.presObjectUrls[presItemId] && state.presObjectUrls[presItemId] !== src) {
    URL.revokeObjectURL(state.presObjectUrls[presItemId]);
    delete state.presObjectUrls[presItemId];
  }
  if (src.startsWith('blob:')) {
    state.presObjectUrls[presItemId] = src;
  }
  const audio = new Audio(src);
  audio.preload = 'metadata';
  audio.volume = state.volume;
  audio.addEventListener('ended', () => stopPresentationAudio());
  state.presAudioElements[presItemId] = audio;
  return audio;
}

function preloadUpcomingCues(lookahead = 3) {
  for (let i = state.currentCueIndex; i < Math.min(state.cues.length, state.currentCueIndex + lookahead); i++) {
    const cue = state.cues[i];
    const audio = cue && !cue.missing && state.audioElements[cue.id];
    if (audio && audio.preload !== 'auto') {
      audio.preload = 'auto';
    }
  }
}

function findCueObject(cueId) {
  for (const scene of SHOW_DATA.scenes) {
    const found = scene.cues.find(c => c.id === cueId) || (scene.customCues || []).find(c => c.id === cueId);
    if (found) return { scene, cue: found };
  }
  return null;
}

function syncCuesPreservingPosition(preferredCueId = null) {
  const prevId = preferredCueId || state.cues[state.currentCueIndex]?.id;
  state.cues = buildFlatCueList();
  if (state.cues.length === 0) {
    state.currentCueIndex = 0;
    return;
  }
  if (prevId) {
    const idx = state.cues.findIndex(c => c.id === prevId);
    if (idx !== -1) {
      state.currentCueIndex = idx;
      return;
    }
  }
  if (state.currentCueIndex >= state.cues.length) {
    state.currentCueIndex = state.cues.length - 1;
  }
}

// ========== PRELOAD & APPLY PERSISTED EDITS ==========
async function initDataAndAudio() {
  const edits = loadMetaEdits();

  for (const scene of SHOW_DATA.scenes) {
    scene.customCues = Array.isArray(edits.customCues[scene.id]) ? edits.customCues[scene.id] : [];

    for (const cue of scene.cues) {
      if (edits.removedCueIds.includes(cue.id)) {
        cue.removed = true;
      }
      if (edits.replacedCues[cue.id]) {
        cue.file = edits.replacedCues[cue.id].file;
        cue.replaced = true;
        cue.missing = false;
      }
      if (edits.cueVolumes && Object.prototype.hasOwnProperty.call(edits.cueVolumes, cue.id)) {
        cue.defaultVolume = edits.cueVolumes[cue.id];
      }
      if (edits.cueFades && edits.cueFades[cue.id]) {
        cue.fadeIn = Boolean(edits.cueFades[cue.id].fadeIn);
        cue.fadeOut = Boolean(edits.cueFades[cue.id].fadeOut);
      }
    }
  }

  for (const pres of SHOW_DATA.presentations) {
    for (const item of pres.items) {
      if (edits.removedPresAudioIds.includes(item.id)) {
        item.file = '';
        item.audioRemoved = true;
      }
      if (edits.presReplaced[item.id]) {
        item.file = edits.presReplaced[item.id];
        item.replaced = true;
      }
    }
  }

  if (edits.customPresItems.length > 0) {
    let customGroup = SHOW_DATA.presentations.find(p => p.id === 'apres-extras');
    if (!customGroup) {
      customGroup = { id: 'apres-extras', turma: 'EXTRAS ADICIONADAS', items: [] };
      SHOW_DATA.presentations.push(customGroup);
    }
    for (const ci of edits.customPresItems) {
      customGroup.items.push(ci);
    }
  }

  state.cues = buildFlatCueList();

  for (const scene of SHOW_DATA.scenes) {
    for (const cue of [...scene.cues, ...(scene.customCues || [])]) {
      if (!cue.replaced && !cue.custom && !cue.missing && cue.file) {
        createCueAudio(cue.file, cue.id);
      }
    }
  }

  for (const pres of SHOW_DATA.presentations) {
    for (const item of pres.items) {
      if (!item.replaced && !item.custom && item.file) {
        createPresAudio(item.file, item.id);
      }
    }
  }

  for (const scene of SHOW_DATA.scenes) {
    for (const cue of [...scene.cues, ...(scene.customCues || [])]) {
      if (cue.replaced || cue.custom) {
        const blob = await idbGet('cue:' + cue.id);
        if (blob) {
          cue.missing = false;
          createCueAudio(URL.createObjectURL(blob), cue.id);
        }
      }
    }
  }

  for (const pres of SHOW_DATA.presentations) {
    for (const item of pres.items) {
      if (item.replaced || item.custom) {
        const blob = await idbGet('pres:' + item.id);
        if (blob) {
          createPresAudio(URL.createObjectURL(blob), item.id);
        }
      }
    }
  }

  renderRoteiro();
  renderPresentations();
  updateUI();
}

// ========== CUE ACTIONS (PLAY / PAUSE / REPLACE / REMOVE / RESTORE / ADD) ==========
function playCueById(cueId) {
  const idx = state.cues.findIndex(c => c.id === cueId);
  if (idx === -1) return;

  if (state.currentCueIndex === idx) {
    if (state.isPlaying) {
      pauseCurrentAudio();
      return;
    }
    if (state.isPaused && state.activeAudio) {
      resumeCurrentAudio();
      return;
    }
  }

  stopAllAudio();
  state.currentCueIndex = idx;
  playCurrentCue();
}

async function replaceCueAudio(cueId, file) {
  const found = findCueObject(cueId);
  if (!found || !file) return;

  const { cue } = found;
  const wasActive = (state.isPlaying || state.isPaused) && state.cues[state.currentCueIndex]?.id === cueId;
  if (wasActive) stopCurrentAudio();

  const url = URL.createObjectURL(file);
  createCueAudio(url, cueId);
  await idbSet('cue:' + cueId, file);

  cue.file = file.name;
  cue.replaced = true;
  cue.missing = false;
  cue.removed = false;

  syncCuesPreservingPosition(cueId);
  saveMetaEdits();
  renderRoteiro();
  updateUI();
  showToast(`🔄 Som carregado: ${cue.label} → ${file.name}`, 'success');
}

async function removeCue(sceneId, cueId) {
  const scene = SHOW_DATA.scenes.find(s => s.id === sceneId);
  if (!scene) return;

  if ((state.isPlaying || state.isPaused) && state.cues[state.currentCueIndex]?.id === cueId) {
    stopCurrentAudio();
  }

  const customIdx = (scene.customCues || []).findIndex(c => c.id === cueId);
  if (customIdx !== -1) {
    const removedCue = scene.customCues[customIdx];
    scene.customCues.splice(customIdx, 1);
    delete state.audioElements[cueId];
    if (state.objectUrls[cueId]) {
      URL.revokeObjectURL(state.objectUrls[cueId]);
      delete state.objectUrls[cueId];
    }
    await idbDelete('cue:' + cueId);
    syncCuesPreservingPosition();
    saveMetaEdits();
    renderRoteiro();
    updateUI();
    showToast(`🗑 Som removido: ${removedCue.label}`, 'info');
    return;
  }

  const cue = scene.cues.find(c => c.id === cueId);
  if (!cue) return;
  cue.removed = true;
  syncCuesPreservingPosition();
  saveMetaEdits();
  renderRoteiro();
  updateUI();
  showToast(`🗑 Som removido do roteiro: ${cue.label}`, 'info');
}

function restoreCue(cueId) {
  const found = findCueObject(cueId);
  if (!found) return;
  found.cue.removed = false;
  if (!found.cue.missing && !state.audioElements[cueId] && found.cue.file) {
    createCueAudio(found.cue.file, cueId);
  }
  syncCuesPreservingPosition(cueId);
  saveMetaEdits();
  renderRoteiro();
  updateUI();
  showToast(`↩ Som restaurado: ${found.cue.label}`, 'success');
}

async function addCustomCueToScene(sceneId, { label, description, file, fadeIn, fadeOut, optional }) {
  const scene = SHOW_DATA.scenes.find(s => s.id === sceneId);
  if (!scene || !file) return;

  const id = `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  const cleanLabel = (label || '').trim() || file.name.replace(/\.[^.]+$/, '').toUpperCase();
  const cleanDesc = (description || '').trim() || `Arquivo adicionado: ${file.name}`;

  const newCue = {
    id,
    label: cleanLabel,
    description: cleanDesc,
    file: file.name,
    fadeIn: Boolean(fadeIn),
    fadeOut: Boolean(fadeOut),
    optional: Boolean(optional),
    custom: true,
    removed: false,
  };

  if (!scene.customCues) scene.customCues = [];
  scene.customCues.push(newCue);

  createCueAudio(URL.createObjectURL(file), id);
  await idbSet('cue:' + id, file);

  syncCuesPreservingPosition(id);
  saveMetaEdits();
  renderRoteiro();
  updateUI();
  showToast(`➕ Som adicionado em ${scene.title}: ${cleanLabel}`, 'success');
}

async function restoreAllDefaults() {
  if (!confirm('Restaurar todos os sons originais do roteiro?\nIsso vai desfazer sons removidos, trocados ou adicionados manualmente.')) {
    return;
  }
  stopAllAudio();
  stopPresentationAudio();
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch { /* ignore */ }
  await idbClearAll();
  location.reload();
}

// ========== RENDER CUE MARKER ==========
function buildCueMarkerElement(scene, cue) {
  const marker = document.createElement('div');
  marker.className = 'sound-cue-marker'
    + (cue.optional ? ' optional-cue' : '')
    + (cue.missing ? ' missing-cue' : '')
    + (cue.reused ? ' removable-cue' : '')
    + (cue.custom ? ' custom-cue' : '')
    + (cue.removed ? ' removed-cue' : '');
  marker.id = `marker-${cue.id}`;

  const optionalBadge = cue.optional ? `<span class="optional-badge">OPCIONAL</span>` : '';
  const fadeInBadge = cue.fadeIn ? `<span class="fadein-badge">🔊 FADE IN</span>` : '';
  const fadeBadge = cue.fadeOut ? `<span class="fade-badge">🔉 FADE OUT</span>` : '';
  const missingBadge = cue.missing ? `<span class="missing-badge">⚠ SEM ÁUDIO</span>` : '';
  const reusedBadge = cue.reused && !cue.replaced ? `<span class="removable-badge">♻ REAPROV.</span>` : '';
  const replacedBadge = cue.replaced ? `<span class="custom-badge">🔄 PERSONAL.</span>` : '';
  const customBadge = cue.custom ? `<span class="custom-badge">➕ ADICIONADO</span>` : '';
  const optionalHint = cue.optionalHint ? `<div class="cue-optional-hint">${escapeHtml(cue.optionalHint)}</div>` : '';

  if (cue.removed) {
    marker.innerHTML = `
      <span class="cue-icon">🔇</span>
      <div class="cue-info">
        <div class="cue-label">${escapeHtml(cue.label)}</div>
        <div class="cue-filename">Som removido da fila (pressione ↩ para restaurar)</div>
      </div>
      <div class="cue-actions">
        <button class="btn-cue-restore" type="button" title="Restaurar este som no roteiro">↩ Restaurar</button>
      </div>
    `;
    marker.querySelector('.btn-cue-restore')?.addEventListener('click', (e) => {
      e.stopPropagation();
      restoreCue(cue.id);
    });
    return marker;
  }

  const playDisabledAttr = cue.missing ? 'disabled style="opacity:0.4;cursor:not-allowed;"' : '';
  const uploadText = cue.missing ? '📂 Adicionar' : '📂 Trocar';
  const volOptions = [
    { val: '', text: 'Vol: Manual' },
    { val: '0.1', text: 'Vol: 10%' },
    { val: '0.2', text: 'Vol: 20%' },
    { val: '0.25', text: 'Vol: 25%' },
    { val: '0.35', text: 'Vol: 35%' },
    { val: '0.5', text: 'Vol: 50%' },
    { val: '0.7', text: 'Vol: 70%' },
    { val: '0.85', text: 'Vol: 85%' },
    { val: '1', text: 'Vol: 100%' },
  ];
  const currentVolStr = typeof cue.defaultVolume === 'number' ? String(cue.defaultVolume) : '';
  const hasCustomVol = currentVolStr !== '' && !volOptions.some(o => o.val === currentVolStr);
  const volSelectHtml = `
    <select class="cue-vol-select" title="Volume padrão programado ao tocar este som">
      ${volOptions.map(o => `<option value="${o.val}" ${currentVolStr === o.val ? 'selected' : ''}>${o.text}</option>`).join('')}
      ${hasCustomVol ? `<option value="${currentVolStr}" selected>Vol: ${Math.round(cue.defaultVolume * 100)}%</option>` : ''}
    </select>
  `;

  const fadeSelectValue = (cue.fadeIn && cue.fadeOut) ? 'both' : (cue.fadeIn ? 'in' : (cue.fadeOut ? 'out' : 'none'));
  const fadeSelectHtml = `
    <select class="cue-fade-select" title="Programar Fade In / Fade Out antes de tocar">
      <option value="none" ${fadeSelectValue === 'none' ? 'selected' : ''}>Fade: Sem</option>
      <option value="in" ${fadeSelectValue === 'in' ? 'selected' : ''}>Fade: In</option>
      <option value="out" ${fadeSelectValue === 'out' ? 'selected' : ''}>Fade: Out</option>
      <option value="both" ${fadeSelectValue === 'both' ? 'selected' : ''}>Fade: In+Out</option>
    </select>
  `;

  marker.innerHTML = `
    <span class="cue-icon">🔊</span>
    <div class="cue-info">
      <div class="cue-label">${escapeHtml(cue.label)} ${optionalBadge} ${fadeInBadge} ${fadeBadge} ${missingBadge} ${reusedBadge} ${replacedBadge} ${customBadge}</div>
      <div class="cue-filename">${escapeHtml(cue.description || cue.file)}</div>
      ${optionalHint}
    </div>
    <div class="cue-actions">
      ${volSelectHtml}
      ${fadeSelectHtml}
      <button class="btn-cue-play" type="button" ${playDisabledAttr} title="Tocar / Pausar este som">▶</button>
      <label class="btn-cue-replace" title="Carregar ou trocar por outro arquivo de áudio do computador">
        <span>${uploadText}</span>
        <input type="file" accept="audio/*,video/mp4" style="display:none;">
      </label>
      <button class="btn-cue-remove" type="button" title="Remover este som do roteiro">🗑</button>
      <span class="cue-status-badge pending">Pendente</span>
    </div>
  `;

  marker.querySelector('.cue-fade-select')?.addEventListener('change', (e) => {
    e.stopPropagation();
    const val = e.target.value;
    cue.fadeIn = val === 'in' || val === 'both';
    cue.fadeOut = val === 'out' || val === 'both';
    syncCuesPreservingPosition(cue.id);
    saveMetaEdits();
    renderRoteiro();
    updateUI();
    showToast(`🎚 Fade (${cue.label}): ${e.target.options[e.target.selectedIndex].text}`, 'info');
  });
  marker.querySelector('.cue-fade-select')?.addEventListener('click', (e) => e.stopPropagation());

  marker.querySelector('.cue-vol-select')?.addEventListener('change', (e) => {
    e.stopPropagation();
    const rawVal = e.target.value;
    cue.defaultVolume = rawVal === '' ? null : parseFloat(rawVal);
    syncCuesPreservingPosition(cue.id);
    saveMetaEdits();
    renderCueList();
    showToast(
      typeof cue.defaultVolume === 'number'
        ? `🔊 Volume programado (${cue.label}): ${Math.round(cue.defaultVolume * 100)}%`
        : `🔊 Volume de ${cue.label}: Manual`,
      'info'
    );
  });
  marker.querySelector('.cue-vol-select')?.addEventListener('click', (e) => e.stopPropagation());

  marker.querySelector('.btn-cue-play')?.addEventListener('click', (e) => {
    e.stopPropagation();
    playCueById(cue.id);
  });

  const fileInput = marker.querySelector('input[type="file"]');
  fileInput?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file) replaceCueAudio(cue.id, file);
  });

  marker.querySelector('.btn-cue-remove')?.addEventListener('click', (e) => {
    e.stopPropagation();
    removeCue(scene.id, cue.id);
  });

  marker.addEventListener('click', (e) => {
    if (e.target.closest('.cue-actions')) return;
    const globalIdx = state.cues.findIndex(c => c.id === cue.id);
    if (globalIdx !== -1) {
      jumpToCue(globalIdx);
    }
  });

  return marker;
}

// ========== RENDER ROTEIRO ==========
function renderRoteiro() {
  const container = document.getElementById('roteiro-container');
  container.innerHTML = '';

  for (const scene of SHOW_DATA.scenes) {
    const block = document.createElement('div');
    block.className = 'scene-block';
    block.id = `scene-${scene.id}`;

    const header = document.createElement('div');
    header.className = 'scene-header';
    header.innerHTML = `
      <h2>
        <span class="scene-number">${scene.number}</span>
        CENA ${scene.number} – ${escapeHtml(scene.title)}
      </h2>
      <div style="display:flex;align-items:center;gap:12px;">
        <span class="scene-meta">${escapeHtml(scene.meta || '')}</span>
        <span class="toggle-icon">▼</span>
      </div>
    `;
    header.addEventListener('click', () => {
      block.classList.toggle('collapsed');
    });

    const body = document.createElement('div');
    body.className = 'scene-body';

    if (scene.description) {
      const desc = document.createElement('div');
      desc.className = 'scene-description';
      desc.textContent = scene.description;
      body.appendChild(desc);
    }

    for (const line of scene.lines) {
      if (line.type === 'direction') {
        const div = document.createElement('div');
        div.className = 'script-line direction';
        div.textContent = `(${line.text})`;
        body.appendChild(div);
      } else if (line.type === 'dialogue') {
        const div = document.createElement('div');
        div.className = 'script-line dialogue';
        div.innerHTML = `<span class="character-name">${escapeHtml(line.character)}:</span> <span class="line-text">${escapeHtml(line.text)}</span>`;
        body.appendChild(div);
      } else if (line.type === 'cue') {
        const cue = scene.cues[line.cueIndex];
        if (cue) {
          body.appendChild(buildCueMarkerElement(scene, cue));
        }
      }
    }

    for (const customCue of (scene.customCues || [])) {
      body.appendChild(buildCueMarkerElement(scene, customCue));
    }

    const addBar = document.createElement('div');
    addBar.className = 'scene-add-sound-bar';
    addBar.innerHTML = `
      <button type="button" class="btn-add-sound">➕ Adicionar outro som nesta cena</button>
      <div class="add-sound-form hidden">
        <div class="add-sound-row">
          <input type="text" class="add-sound-input js-add-label" placeholder="Nome do som (ex: Efeito / Música)">
          <input type="text" class="add-sound-input js-add-desc" placeholder="Descrição / momento da cena (opcional)">
        </div>
        <div class="add-sound-options">
          <input type="file" accept="audio/*,video/mp4" class="js-add-file">
          <label><input type="checkbox" class="js-add-fadein"> 🔊 Fade In ao iniciar</label>
          <label><input type="checkbox" class="js-add-fade" checked> 🔉 Fade Out ao cortar</label>
          <label><input type="checkbox" class="js-add-opt"> Opcional (pular com →)</label>
        </div>
        <div class="add-sound-actions">
          <button type="button" class="btn btn-reset js-add-cancel">Cancelar</button>
          <button type="button" class="btn btn-primary js-add-save">Salvar Som</button>
        </div>
      </div>
    `;

    const toggleBtn = addBar.querySelector('.btn-add-sound');
    const form = addBar.querySelector('.add-sound-form');
    const labelInput = addBar.querySelector('.js-add-label');
    const descInput = addBar.querySelector('.js-add-desc');
    const fileInput = addBar.querySelector('.js-add-file');
    const fadeInInput = addBar.querySelector('.js-add-fadein');
    const fadeInput = addBar.querySelector('.js-add-fade');
    const optInput = addBar.querySelector('.js-add-opt');

    toggleBtn.addEventListener('click', () => {
      form.classList.toggle('hidden');
      if (!form.classList.contains('hidden')) {
        labelInput.focus();
      }
    });

    fileInput.addEventListener('change', () => {
      const f = fileInput.files?.[0];
      if (f && !labelInput.value.trim()) {
        labelInput.value = f.name.replace(/\.[^.]+$/, '');
      }
    });

    addBar.querySelector('.js-add-cancel').addEventListener('click', () => {
      form.classList.add('hidden');
    });

    addBar.querySelector('.js-add-save').addEventListener('click', async () => {
      const f = fileInput.files?.[0];
      if (!f) {
        showToast('Selecione um arquivo de áudio primeiro!', 'warning');
        return;
      }
      await addCustomCueToScene(scene.id, {
        label: labelInput.value,
        description: descInput.value,
        file: f,
        fadeIn: fadeInInput.checked,
        fadeOut: fadeInput.checked,
        optional: optInput.checked,
      });
    });

    body.appendChild(addBar);

    block.appendChild(header);
    block.appendChild(body);
    container.appendChild(block);

    // ===== Inject presentations inline after scene 11 (2026 — O Terceirão e o Showrau) =====
    if (scene.id === 'cena-11') {
      container.appendChild(buildPresentationsSection());
    }
  }
}

// ========== RENDER PRESENTATIONS (INLINE IN ROTEIRO) ==========
function buildPresentationsSection() {
  const section = document.createElement('section');
  section.className = 'inline-presentations-section';
  section.id = 'inline-presentations';

  const inner = document.createElement('div');
  inner.id = 'presentations-container';
  section.appendChild(inner);

  renderPresentationsInto(inner);
  return section;
}

function renderPresentations() {
  const container = document.getElementById('presentations-container');
  if (!container) return;
  renderPresentationsInto(container);
}

function renderPresentationsInto(container) {
  const totalItems = SHOW_DATA.presentations.reduce((acc, g) => acc + g.items.length, 0);

  container.innerHTML = `
    <div class="pres-section-header">
      <div>
        <h2>🎤 APRESENTAÇÕES (${totalItems})</h2>
        <span class="pres-section-subtitle">Ordem oficial do Showrau — clique em ▶ para tocar ou 📂 para vincular áudio</span>
      </div>
      <div class="pres-header-actions">
        <button class="btn" id="btn-toggle-add-pres">➕ Adicionar</button>
        <button class="btn btn-primary" id="btn-stop-all-pres">⏹ Parar Som</button>
      </div>
    </div>
    <div class="add-sound-form hidden" id="add-pres-form" style="margin-bottom:16px;">
      <div class="add-sound-row">
        <input type="text" class="add-sound-input" id="pres-new-name" placeholder="Nome (ex: Siméia & Letícia – Música 1)">
        <input type="text" class="add-sound-input" id="pres-new-type" placeholder="Turma / Tipo (ex: 3° B · Jogo Musical)">
      </div>
      <div class="add-sound-options">
        <input type="file" accept="audio/*,video/mp4" id="pres-new-file">
      </div>
      <div class="add-sound-actions">
        <button type="button" class="btn btn-reset" id="pres-new-cancel">Cancelar</button>
        <button type="button" class="btn btn-primary" id="pres-new-save">Adicionar</button>
      </div>
    </div>
    <div class="pres-list" id="pres-grid"></div>
  `;

  const addForm = container.querySelector('#add-pres-form');
  container.querySelector('#btn-toggle-add-pres')?.addEventListener('click', () => {
    addForm?.classList.toggle('hidden');
  });
  container.querySelector('#pres-new-cancel')?.addEventListener('click', () => {
    addForm?.classList.add('hidden');
  });
  container.querySelector('#pres-new-save')?.addEventListener('click', async () => {
    const nameEl = container.querySelector('#pres-new-name');
    const typeEl = container.querySelector('#pres-new-type');
    const fileEl = container.querySelector('#pres-new-file');
    const file = fileEl?.files?.[0];
    if (!nameEl.value.trim() && !file) {
      showToast('Digite o nome ou escolha um arquivo de áudio.', 'warning');
      return;
    }
    const id = `pres-custom-${Date.now()}`;
    const item = {
      id,
      turma: 'EXTRA',
      name: nameEl.value.trim() || file.name.replace(/\.[^.]+$/, ''),
      type: typeEl.value.trim() || 'Extra',
      duration: '',
      file: file ? file.name : '',
      custom: true,
    };
    let group = SHOW_DATA.presentations.find(p => p.id === 'apres-extras');
    if (!group) {
      group = { id: 'apres-extras', turma: 'EXTRAS ADICIONADAS', items: [] };
      SHOW_DATA.presentations.push(group);
    }
    group.items.push(item);
    if (file) {
      createPresAudio(URL.createObjectURL(file), id);
      await idbSet('pres:' + id, file);
    }
    saveMetaEdits();
    renderPresentations();
    showToast(`➕ Apresentação adicionada: ${item.name}`, 'success');
  });

  const listEl = container.querySelector('#pres-grid');
  let orderCounter = 0;

  for (const pres of SHOW_DATA.presentations) {
    if (pres.items.length === 0) continue;

    for (const item of pres.items) {
      orderCounter++;
      const isThisActive = state.activePresId === item.id;
      const isThisPlaying = isThisActive && !state.isPresPaused;
      const isThisPaused = isThisActive && state.isPresPaused;

      const row = document.createElement('div');
      row.className = 'pres-list-row'
        + (isThisPlaying ? ' pres-playing' : '')
        + (isThisPaused ? ' pres-paused' : '');
      row.id = `pres-item-${item.id}`;

      const hasAudio = Boolean(state.presAudioElements[item.id]);
      const turmaLabel = item.turma || pres.turma || '';
      const metaParts = [];
      if (item.duration) metaParts.push(`⏱ ${escapeHtml(item.duration)}`);
      if (item.file) metaParts.push(`🎵 ${escapeHtml(item.file.replace(/^audio\//, ''))}`);
      if (item.needs) metaParts.push(`🛠 ${escapeHtml(item.needs)}`);
      if (isThisPaused) metaParts.push('⏸ Pausado');

      row.innerHTML = `
        <span class="pres-row-num">${orderCounter}</span>
        ${turmaLabel ? `<span class="pres-turma-pill">${escapeHtml(turmaLabel)}</span>` : ''}
        <div class="pres-row-main">
          <div class="pres-row-title">${escapeHtml(item.name)}</div>
          ${metaParts.length > 0 ? `<div class="pres-row-meta">${metaParts.join(' · ')}</div>` : ''}
        </div>
        <div class="pres-audio-actions">
          <button class="btn-pres-play" data-id="${item.id}" ${hasAudio ? '' : 'disabled style="opacity:0.32;cursor:not-allowed;"'} title="${isThisPaused ? 'Retomar música' : 'Tocar música'}">▶</button>
          <button class="btn-pres-pause" data-id="${item.id}" ${isThisPlaying ? '' : 'disabled style="opacity:0.32;cursor:not-allowed;"'} title="Pausar (P)">⏸</button>
          <button class="btn-pres-stop" data-id="${item.id}" title="Parar (Esc)">⏹</button>
          <label class="btn-pres-upload" title="Carregar/trocar MP3">
            📂
            <input type="file" accept="audio/*,video/mp4" data-id="${item.id}" style="display:none;">
          </label>
          ${(hasAudio || item.custom) ? `<button class="btn-pres-remove" title="${item.custom ? 'Remover apresentação' : 'Desvincular áudio'}">🗑</button>` : ''}
        </div>
      `;

      const playBtn = row.querySelector('.btn-pres-play');
      const pauseBtn = row.querySelector('.btn-pres-pause');
      const stopBtn = row.querySelector('.btn-pres-stop');
      const fileInput = row.querySelector('input[type="file"]');
      const removeBtn = row.querySelector('.btn-pres-remove');

      playBtn.addEventListener('click', () => playPresentationAudio(item.id, item.name));
      pauseBtn.addEventListener('click', () => pausePresentationAudio());
      stopBtn.addEventListener('click', () => stopPresentationAudio());
      fileInput.addEventListener('change', async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        if (state.activePresId === item.id) stopPresentationAudio();
        createPresAudio(URL.createObjectURL(file), item.id);
        await idbSet('pres:' + item.id, file);
        item.file = file.name;
        item.replaced = true;
        item.audioRemoved = false;
        saveMetaEdits();
        renderPresentations();
        showToast(`🎵 Áudio carregado: ${file.name}`, 'success');
      });

      removeBtn?.addEventListener('click', async () => {
        if (state.activePresId === item.id) stopPresentationAudio();
        delete state.presAudioElements[item.id];
        if (state.presObjectUrls[item.id]) {
          URL.revokeObjectURL(state.presObjectUrls[item.id]);
          delete state.presObjectUrls[item.id];
        }
        await idbDelete('pres:' + item.id);
        if (item.custom) {
          pres.items = pres.items.filter(i => i.id !== item.id);
        } else {
          item.file = '';
          item.replaced = false;
          item.audioRemoved = true;
        }
        saveMetaEdits();
        renderPresentations();
        showToast('🗑 Áudio/apresentação removido(a)', 'info');
      });

      listEl.appendChild(row);
    }
  }

  container.querySelector('#btn-stop-all-pres')?.addEventListener('click', stopPresentationAudio);
}

function playPresentationAudio(id, label) {
  const audio = state.presAudioElements[id];
  if (!audio) {
    showToast('Carregue um arquivo de áudio primeiro!', 'warning');
    return;
  }

  if (state.activePresId === id && state.isPresPaused && state.activePresAudio) {
    state.activePresAudio.volume = state.volume;
    state.activePresAudio.play().then(() => {
      state.isPresPaused = false;
      renderPresentations();
      showToast(`▶ Retomando: ${label}`, 'success');
    }).catch(err => {
      console.error('Erro ao retomar apresentação:', err);
      showToast('Erro ao retomar áudio da apresentação.', 'warning');
    });
    return;
  }

  stopAllAudio();
  stopPresentationAudio();

  audio.currentTime = 0;
  audio.volume = state.volume;
  audio.play().then(() => {
    state.activePresAudio = audio;
    state.activePresId = id;
    state.isPresPaused = false;
    renderPresentations();
    showToast(`🎤 Tocando: ${label}`, 'success');
  }).catch(err => {
    console.error('Erro ao tocar apresentação:', err);
    showToast('Erro ao reproduzir áudio da apresentação.', 'warning');
  });
}

function pausePresentationAudio() {
  if (!state.activePresAudio || state.isPresPaused) return;
  state.activePresAudio.pause();
  state.isPresPaused = true;
  renderPresentations();
  showToast('⏸ Apresentação pausada', 'info');
}

function togglePausePresentationAudio() {
  if (!state.activePresAudio) return;
  if (state.isPresPaused) {
    playPresentationAudio(state.activePresId, 'Apresentação');
  } else {
    pausePresentationAudio();
  }
}

function stopPresentationAudio() {
  if (state.activePresAudio) {
    state.activePresAudio.pause();
    state.activePresAudio.currentTime = 0;
  }
  state.activePresAudio = null;
  state.activePresId = null;
  state.isPresPaused = false;
  renderPresentations();
}

// Unified view: no tabs needed

// ========== RENDER CUE LIST (SIDEBAR) ==========
function renderCueList() {
  const container = document.getElementById('cue-list-container');
  container.innerHTML = '';

  state.cues.forEach((cue, index) => {
    const item = document.createElement('div');
    item.className = 'cue-list-item';
    item.id = `cue-item-${index}`;

    if (cue.optional) item.classList.add('optional-item');
    if (cue.missing) item.classList.add('missing-item');

    let statusIcon = '';
    if (index < state.currentCueIndex) {
      item.classList.add('played');
      statusIcon = '✓';
    } else if (index === state.currentCueIndex) {
      if (state.isPlaying) {
        item.classList.add('playing-item');
        statusIcon = state.isFading ? '🔉' : '♪';
      } else if (state.isPaused) {
        item.classList.add('paused-item');
        statusIcon = '⏸';
      } else {
        item.classList.add('current');
        statusIcon = '►';
      }
    }

    const optTag = cue.optional ? '<span class="optional-tag">OPC</span>' : '';
    const fadeInTag = cue.fadeIn ? '<span class="fadein-tag">IN</span>' : '';
    const fadeTag = cue.fadeOut ? '<span class="fade-tag">OUT</span>' : '';
    const missingTag = cue.missing ? '<span class="missing-tag">⚠</span>' : '';
    const modTag = (cue.reused && !cue.replaced) ? '<span class="removable-tag">♻</span>' : (cue.custom || cue.replaced ? '<span class="removable-tag">🔄</span>' : '');

    item.innerHTML = `
      <span class="cue-number">${index + 1}</span>
      <div class="cue-list-info">
        <div class="cue-list-name">${escapeHtml(cue.label)} ${optTag} ${fadeInTag} ${fadeTag} ${missingTag} ${modTag}</div>
        <div class="cue-list-scene">Cena: ${escapeHtml(cue.sceneTitle)}</div>
      </div>
      <span class="cue-list-status">${statusIcon}</span>
    `;

    item.addEventListener('click', () => jumpToCue(index));
    container.appendChild(item);
  });
}

// ========== UPDATE UI STATE ==========
function updateUI() {
  preloadUpcomingCues();
  renderCueList();
  updateMarkers();
  updateNowPlaying();
  updateSpacebarHint();
  updateStatusBar();
  updatePauseButton();
  highlightActiveScene();
}

function updatePauseButton() {
  const btn = document.getElementById('btn-pause');
  if (!btn) return;
  if (state.isPlaying) {
    btn.textContent = '⏸';
    btn.title = 'Pausar som (P)';
    btn.classList.remove('is-paused');
  } else if (state.isPaused) {
    btn.textContent = '▶';
    btn.title = 'Retomar som pausado (P)';
    btn.classList.add('is-paused');
  } else {
    btn.textContent = '▶';
    btn.title = 'Tocar cue atual (Espaço / P)';
    btn.classList.remove('is-paused');
  }
}

function updateMarkers() {
  state.cues.forEach((cue, index) => {
    const marker = document.getElementById(`marker-${cue.id}`);
    if (!marker || cue.removed) return;

    marker.className = 'sound-cue-marker'
      + (cue.optional ? ' optional-cue' : '')
      + (cue.missing ? ' missing-cue' : '')
      + (cue.reused ? ' removable-cue' : '')
      + (cue.custom ? ' custom-cue' : '');

    const badge = marker.querySelector('.cue-status-badge');
    const icon = marker.querySelector('.cue-icon');
    const playBtn = marker.querySelector('.btn-cue-play');

    if (playBtn && !cue.missing) {
      playBtn.classList.remove('is-playing-btn');
      playBtn.textContent = '▶';
      playBtn.title = 'Tocar este som agora';
    }

    if (index < state.currentCueIndex) {
      marker.classList.add('cue-done');
      if (badge) { badge.className = 'cue-status-badge done'; badge.textContent = 'Tocado'; }
      if (icon) icon.textContent = '✅';
    } else if (index === state.currentCueIndex) {
      if (state.isPlaying) {
        marker.classList.add('cue-playing');
        if (badge) {
          badge.className = 'cue-status-badge playing';
          badge.textContent = state.isFading ? 'Abaixando...' : 'Tocando';
        }
        if (icon) icon.textContent = state.isFading ? '🔉' : '🎵';
        if (playBtn && !cue.missing) {
          playBtn.textContent = '⏸';
          playBtn.title = 'Pausar este som';
          playBtn.classList.add('is-playing-btn');
        }
      } else if (state.isPaused) {
        marker.classList.add('cue-paused');
        if (badge) {
          badge.className = 'cue-status-badge paused';
          badge.textContent = 'Pausado';
        }
        if (icon) icon.textContent = '⏸';
        if (playBtn && !cue.missing) {
          playBtn.textContent = '▶';
          playBtn.title = 'Continuar de onde parou';
        }
      } else {
        marker.classList.add('cue-ready');
        if (badge) {
          badge.className = 'cue-status-badge ready';
          badge.textContent = cue.optional ? 'Opcional – Pronto' : 'Próximo';
        }
        if (icon) icon.textContent = '⏳';
      }
    } else {
      if (badge) { badge.className = 'cue-status-badge pending'; badge.textContent = 'Pendente'; }
      if (icon) icon.textContent = '🔊';
    }
  });
}

function updateNowPlaying() {
  const npTitle = document.getElementById('np-title');
  const npScene = document.getElementById('np-scene');
  const npContainer = document.getElementById('now-playing');

  npContainer.classList.remove('is-playing', 'is-paused');

  if (state.isPlaying && state.currentCueIndex < state.cues.length) {
    const cue = state.cues[state.currentCueIndex];
    npTitle.textContent = (state.isFading ? '🔉 Abaixa: ' : '') + cue.label;
    npTitle.classList.remove('np-idle');
    npScene.textContent = cue.sceneTitle;
    npContainer.classList.add('is-playing');
  } else if (state.isPaused && state.currentCueIndex < state.cues.length) {
    const cue = state.cues[state.currentCueIndex];
    npTitle.textContent = `⏸ Pausado: ${cue.label}`;
    npTitle.classList.remove('np-idle');
    npScene.textContent = cue.sceneTitle;
    npContainer.classList.add('is-paused');
  } else if (state.currentCueIndex < state.cues.length) {
    const cue = state.cues[state.currentCueIndex];
    const prefix = cue.optional ? '(Opcional) ' : '';
    npTitle.textContent = `Próximo: ${prefix}${cue.label}`;
    npTitle.classList.add('np-idle');
    npScene.textContent = cue.sceneTitle;
  } else {
    npTitle.textContent = 'Show finalizado!';
    npTitle.classList.add('np-idle');
    npScene.textContent = '';
  }
}

function updateSpacebarHint() {
  const hint = document.getElementById('spacebar-hint');
  const nextSound = hint.querySelector('.next-sound');
  const hintText = hint.querySelector('.hint-text');

  if (state.isPlaying) {
    const currentCue = state.cues[state.currentCueIndex];
    if (state.isFading) {
      hintText.innerHTML = '🔉 Abaixando volume... <kbd class="hint-kbd">Esc</kbd> corte imediato';
      nextSound.textContent = '';
    } else if (state.isFadingIn) {
      hintText.innerHTML = '🔊 Fade In... <kbd class="hint-kbd">P</kbd> pausar · <kbd class="hint-kbd">Esc</kbd> parar';
      nextSound.textContent = '';
    } else if (currentCue && currentCue.fadeOut) {
      hintText.innerHTML = '<kbd class="hint-kbd">Espaço</kbd> fade out · <kbd class="hint-kbd">P</kbd> pausar · <kbd class="hint-kbd">Esc</kbd> parar';
      nextSound.textContent = '';
    } else {
      hintText.innerHTML = '<kbd class="hint-kbd">P</kbd> pausar · <kbd class="hint-kbd">Esc</kbd> parar · <kbd class="hint-kbd">F</kbd> fade · <kbd class="hint-kbd">Espaço</kbd> cortar';
      nextSound.textContent = '';
    }
    hint.style.borderColor = 'var(--success)';
    hint.style.boxShadow = '0 0 20px var(--success-glow)';
  } else if (state.isPaused) {
    const cue = state.cues[state.currentCueIndex];
    hintText.innerHTML = '⏸ Pausado · <kbd class="hint-kbd">Espaço</kbd> ou <kbd class="hint-kbd">P</kbd> retomar · <kbd class="hint-kbd">Esc</kbd> parar: ';
    nextSound.textContent = cue ? cue.label : '';
    hint.style.borderColor = 'var(--warning)';
    hint.style.boxShadow = '0 0 20px var(--warning-glow)';
  } else if (state.currentCueIndex < state.cues.length) {
    const cue = state.cues[state.currentCueIndex];
    if (cue.missing) {
      hintText.innerHTML = '⚠ Sem áudio carregado · <kbd class="hint-kbd">→</kbd> pular: ';
      nextSound.textContent = cue.label;
      hint.style.borderColor = '#ff6b6b';
      hint.style.boxShadow = '0 0 20px rgba(255,107,107,0.3)';
    } else if (cue.optional) {
      hintText.innerHTML = '<kbd class="hint-kbd">Espaço</kbd> tocar (opcional) · <kbd class="hint-kbd">→</kbd> pular: ';
      nextSound.textContent = cue.label;
      hint.style.borderColor = 'var(--warning)';
      hint.style.boxShadow = '0 0 20px var(--warning-glow)';
    } else {
      hintText.innerHTML = '<kbd class="hint-kbd">Espaço</kbd> para tocar: ';
      nextSound.textContent = cue.label;
      hint.style.borderColor = 'var(--accent)';
      hint.style.boxShadow = '0 0 20px var(--accent-glow)';
    }
  } else {
    hintText.innerHTML = 'Show finalizado! ';
    nextSound.textContent = 'Pressione para reiniciar';
    hint.style.borderColor = 'var(--text-muted)';
    hint.style.boxShadow = 'none';
  }
}

function updateStatusBar() {
  const cueCounter = document.getElementById('status-cue-counter');
  const statusState = document.getElementById('status-state');

  cueCounter.textContent = `${Math.min(state.currentCueIndex + 1, state.cues.length)} / ${state.cues.length}`;

  if (state.isPlaying) {
    statusState.textContent = state.isFading ? 'Fade Out...' : (state.isFadingIn ? 'Fade In...' : 'Tocando');
    statusState.className = 'status-value active';
  } else if (state.isPaused) {
    statusState.textContent = 'Pausado';
    statusState.className = 'status-value waiting';
  } else if (state.currentCueIndex < state.cues.length) {
    const cue = state.cues[state.currentCueIndex];
    statusState.textContent = cue.missing ? 'Sem áudio' : (cue.optional ? 'Opcional' : 'Aguardando');
    statusState.className = 'status-value waiting';
  } else {
    statusState.textContent = 'Finalizado';
    statusState.className = 'status-value';
  }
}

function highlightActiveScene() {
  document.querySelectorAll('.scene-block').forEach(b => b.classList.remove('active-scene'));

  if (state.currentCueIndex < state.cues.length) {
    const cue = state.cues[state.currentCueIndex];
    const sceneBlock = document.getElementById(`scene-${cue.sceneId}`);
    if (sceneBlock) {
      sceneBlock.classList.add('active-scene');
      sceneBlock.classList.remove('collapsed');
    }
  }
}

// ========== AUDIO PROGRESS ==========
function updateProgress(audio) {
  if (!audio || !audio.duration) return;
  const fill = document.getElementById('progress-fill');
  const timeCurrent = document.getElementById('time-current');
  const timeTotal = document.getElementById('time-total');

  const pct = (audio.currentTime / audio.duration) * 100;
  fill.style.width = `${pct}%`;
  timeCurrent.textContent = formatTime(audio.currentTime);
  timeTotal.textContent = formatTime(audio.duration);
}

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

// ========== PLAY / PAUSE / STOP / FADE / NAVIGATE ==========
function clearFadeTimer() {
  if (state.fadeInterval) {
    clearInterval(state.fadeInterval);
    state.fadeInterval = null;
  }
  state.isFading = false;
  state.isFadingIn = false;
}

function fadeInAudio(audio, targetVolume, durationMs = 1500) {
  clearFadeTimer();
  const steps = 25;
  const stepTime = durationMs / steps;
  let currentStep = 0;

  state.isFadingIn = true;
  updateUI();

  state.fadeInterval = setInterval(() => {
    currentStep++;
    const nextVol = Math.min(targetVolume, targetVolume * (currentStep / steps));
    audio.volume = nextVol;

    if (currentStep >= steps || nextVol >= targetVolume) {
      audio.volume = targetVolume;
      clearFadeTimer();
      updateUI();
    }
  }, stepTime);
}

function fadeInAndPlayCurrentCue() {
  if (state.isPlaying && state.activeAudio && !state.isFadingIn) {
    state.activeAudio.volume = 0;
    fadeInAudio(state.activeAudio, state.volume, 1500);
    showToast('🔊 Fade In aplicado', 'info');
    return;
  }
  if (state.isPaused && state.activeAudio) {
    const audio = state.activeAudio;
    const cue = state.cues[state.currentCueIndex];
    audio.volume = 0;
    audio.play().then(() => {
      state.isPlaying = true;
      state.isPaused = false;
      fadeInAudio(audio, state.volume, 1500);
      updateUI();
      showToast(`🔊 Fade In: ${cue ? cue.label : ''}`, 'success');
    }).catch(err => {
      console.error('Erro ao retomar com Fade In:', err);
      showToast('Erro ao retomar o som.', 'warning');
    });
    return;
  }
  playCurrentCue({ forceFadeIn: true });
}

function playCurrentCue(options = {}) {
  const forceFadeIn = Boolean(options.forceFadeIn);
  if (state.cues.length === 0) {
    showToast('Nenhum som ativo na lista!', 'warning');
    return;
  }
  if (state.currentCueIndex >= state.cues.length) {
    resetAll();
    return;
  }

  if (state.isPaused && state.activeAudio) {
    resumeCurrentAudio();
    return;
  }

  const cue = state.cues[state.currentCueIndex];

  if (cue.missing) {
    showToast(`⚠ Sem áudio: ${cue.label} — Pulando...`, 'warning');
    advanceCue();
    return;
  }

  const audio = state.audioElements[cue.id];

  if (!audio) {
    showToast(`Áudio não carregado: ${cue.file}`, 'warning');
    advanceCue();
    return;
  }

  stopAllAudio();

  audio.currentTime = 0;

  // Apply programmed default volume if set on this cue, while keeping manual slider synced
  const targetVol = typeof cue.defaultVolume === 'number' ? cue.defaultVolume : state.volume;
  if (typeof cue.defaultVolume === 'number') {
    state.volume = targetVol;
    const slider = document.getElementById('vol-slider');
    if (slider) slider.value = String(targetVol);
    const volText = document.getElementById('vol-value');
    if (volText) volText.textContent = `${Math.round(targetVol * 100)}%`;
  }

  // Fade in: start at volume 0, ramp up
  if (cue.fadeIn || forceFadeIn) {
    audio.volume = 0;
    audio.play().then(() => {
      state.isPlaying = true;
      state.isPaused = false;
      state.activeAudio = audio;
      fadeInAudio(audio, targetVol, 1500);
      updateUI();
      const tag = cue.optional ? '(Opcional) ' : '';
      showToast(`🔊 Fade In (${Math.round(targetVol * 100)}%): ${tag}${cue.label}`, 'success');

      const marker = document.getElementById(`marker-${cue.id}`);
      if (marker) {
        marker.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }).catch(err => {
      console.error('Erro ao reproduzir:', err);
      showToast(`Erro ao tocar: ${cue.label}`, 'warning');
    });
  } else {
    audio.volume = targetVol;
    audio.play().then(() => {
      state.isPlaying = true;
      state.isPaused = false;
      state.activeAudio = audio;
      updateUI();
      const tag = cue.optional ? '(Opcional) ' : '';
      showToast(`▶ ${tag}${cue.label}`, 'success');

      const marker = document.getElementById(`marker-${cue.id}`);
      if (marker) {
        marker.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }).catch(err => {
      console.error('Erro ao reproduzir:', err);
      showToast(`Erro ao tocar: ${cue.label}`, 'warning');
    });
  }
}

function pauseCurrentAudio() {
  if (!state.activeAudio || !state.isPlaying) return;
  clearFadeTimer();
  state.activeAudio.pause();
  state.isPlaying = false;
  state.isPaused = true;
  updateUI();
  showToast('⏸ Pausado', 'info');
}

function resumeCurrentAudio() {
  if (!state.activeAudio || !state.isPaused) return;
  const cue = state.cues[state.currentCueIndex];
  state.activeAudio.volume = state.volume;
  state.activeAudio.play().then(() => {
    state.isPlaying = true;
    state.isPaused = false;
    updateUI();
    showToast(`▶ Retomando: ${cue ? cue.label : ''}`, 'success');
  }).catch(err => {
    console.error('Erro ao retomar:', err);
    showToast('Erro ao retomar o som.', 'warning');
  });
}

function togglePauseCurrentAudio() {
  if (state.isPlaying) {
    pauseCurrentAudio();
  } else if (state.isPaused && state.activeAudio) {
    resumeCurrentAudio();
  } else {
    playCurrentCue();
  }
}

function fadeOutAndAdvance(durationMs = 1800) {
  if (!state.activeAudio || (!state.isPlaying && !state.isPaused)) return;
  if (state.isFading) return;

  if (state.isPaused) {
    stopCurrentAudio();
    advanceCue();
    return;
  }

  const audio = state.activeAudio;
  const startVolume = audio.volume;
  const steps = 30;
  const stepTime = durationMs / steps;
  let currentStep = 0;

  state.isFading = true;
  updateUI();
  showToast('🔉 Abaixando volume gradualmente...', 'info');

  state.fadeInterval = setInterval(() => {
    currentStep++;
    const nextVol = Math.max(0, startVolume * (1 - currentStep / steps));
    audio.volume = nextVol;

    if (currentStep >= steps || nextVol <= 0.01) {
      clearFadeTimer();
      audio.pause();
      audio.currentTime = 0;
      audio.volume = state.volume;
      state.isPlaying = false;
      state.isPaused = false;
      state.activeAudio = null;
      advanceCue();
    }
  }, stepTime);
}

function stopAllAudio() {
  clearFadeTimer();
  for (const audio of Object.values(state.audioElements)) {
    audio.pause();
    audio.currentTime = 0;
    audio.volume = state.volume;
  }
  state.isPlaying = false;
  state.isPaused = false;
  state.activeAudio = null;

  const fill = document.getElementById('progress-fill');
  if (fill) fill.style.width = '0%';
  const timeCurrent = document.getElementById('time-current');
  if (timeCurrent) timeCurrent.textContent = '0:00';
}

function stopCurrentAudio() {
  clearFadeTimer();
  if (state.activeAudio) {
    state.activeAudio.pause();
    state.activeAudio.currentTime = 0;
    state.activeAudio.volume = state.volume;
    state.isPlaying = false;
    state.isPaused = false;
    state.activeAudio = null;
    const fill = document.getElementById('progress-fill');
    if (fill) fill.style.width = '0%';
    const timeCurrent = document.getElementById('time-current');
    if (timeCurrent) timeCurrent.textContent = '0:00';
    updateUI();
    showToast('⏹ Parado', 'info');
  }
}

function onAudioEnded() {
  clearFadeTimer();
  state.isPlaying = false;
  state.isPaused = false;
  state.activeAudio = null;
  advanceCue();
}

function advanceCue() {
  if (state.currentCueIndex < state.cues.length) {
    state.currentCueIndex++;
  }
  updateUI();
}

function skipOptionalCue() {
  if (state.currentCueIndex < state.cues.length) {
    const cue = state.cues[state.currentCueIndex];
    if (cue.optional || cue.missing) {
      showToast(`⏭ Pulado: ${cue.label}`, 'info');
    }
    stopAllAudio();
    advanceCue();
  }
}

function jumpToCue(index) {
  stopAllAudio();
  state.currentCueIndex = index;
  state.isPlaying = false;
  state.isPaused = false;
  updateUI();
  if (state.cues[index]) {
    showToast(`Pulou para: ${state.cues[index].label}`, 'info');
  }
}

function goToPrevCue() {
  stopAllAudio();
  if (state.currentCueIndex > 0) {
    state.currentCueIndex--;
  }
  updateUI();
}

function goToNextCue() {
  stopAllAudio();
  advanceCue();
}

function resetAll() {
  stopAllAudio();
  state.currentCueIndex = 0;
  state.isPlaying = false;
  state.isPaused = false;
  updateUI();
  showToast('🔄 Resetado ao início', 'info');
}

// ========== VOLUME ==========
function setVolume(value) {
  state.volume = value;
  for (const audio of Object.values(state.audioElements)) {
    if (!state.isFading || audio !== state.activeAudio) {
      audio.volume = value;
    }
  }
  for (const audio of Object.values(state.presAudioElements)) {
    audio.volume = value;
  }
  document.getElementById('vol-value').textContent = `${Math.round(value * 100)}%`;
}

// ========== TOAST ==========
function showToast(message, type = 'info') {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.className = `toast ${type} show`;
  setTimeout(() => {
    toast.classList.remove('show');
  }, 2500);
}

// ========== KEYBOARD HANDLER ==========
function isTypingElement(el) {
  if (!el) return false;
  const tag = el.tagName;
  if (tag === 'TEXTAREA' || tag === 'SELECT') return true;
  if (tag === 'INPUT') {
    const type = (el.type || '').toLowerCase();
    return type !== 'range' && type !== 'checkbox' && type !== 'button';
  }
  return Boolean(el.isContentEditable);
}

document.addEventListener('keydown', (e) => {
  if (isTypingElement(document.activeElement)) return;

  // Escape = stop current audio immediately (roteiro or presentation)
  if (e.code === 'Escape') {
    e.preventDefault();
    stopCurrentAudio();
    stopPresentationAudio();
    return;
  }

  // P = pause / resume current audio (roteiro or presentation)
  if (e.code === 'KeyP' && !e.ctrlKey && !e.metaKey) {
    e.preventDefault();
    if (state.activePresAudio) {
      togglePausePresentationAudio();
    } else {
      togglePauseCurrentAudio();
    }
    return;
  }

  // I = play / resume with Fade In
  if (e.code === 'KeyI' && !e.ctrlKey && !e.metaKey) {
    e.preventDefault();
    fadeInAndPlayCurrentCue();
    return;
  }

  // Spacebar = play next cue / resume paused / fade or cut+advance if playing
  if (e.code === 'Space') {
    e.preventDefault();
    if (state.isPaused && state.activeAudio) {
      resumeCurrentAudio();
    } else if (!state.isPlaying) {
      playCurrentCue();
    } else {
      const currentCue = state.cues[state.currentCueIndex];
      if (currentCue && currentCue.fadeOut) {
        fadeOutAndAdvance();
      } else {
        stopCurrentAudio();
        advanceCue();
      }
    }
  }

  // F = force fade out gradual on any playing audio
  if (e.code === 'KeyF' && !e.ctrlKey && !e.metaKey) {
    e.preventDefault();
    fadeOutAndAdvance();
  }

  // Arrow Right = skip / advance without playing
  if (e.code === 'ArrowRight') {
    e.preventDefault();
    skipOptionalCue();
  }

  // Arrow Left = previous cue
  if (e.code === 'ArrowLeft') {
    e.preventDefault();
    goToPrevCue();
  }

  // R = reset
  if (e.code === 'KeyR' && !e.ctrlKey && !e.metaKey) {
    e.preventDefault();
    resetAll();
  }
});

// ========== PROGRESS BAR SEEK ==========
document.addEventListener('DOMContentLoaded', () => {
  const progressBar = document.getElementById('progress-bar');
  if (progressBar) {
    progressBar.addEventListener('click', (e) => {
      if (state.activeAudio && state.activeAudio.duration) {
        const rect = progressBar.getBoundingClientRect();
        const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        state.activeAudio.currentTime = pct * state.activeAudio.duration;
      }
    });
  }
});

// ========== INIT ==========
document.addEventListener('DOMContentLoaded', async () => {
  document.getElementById('btn-jump-pres')?.addEventListener('click', () => {
    document.getElementById('inline-presentations')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  const volSlider = document.getElementById('vol-slider');
  if (volSlider) {
    volSlider.addEventListener('input', (e) => {
      setVolume(parseFloat(e.target.value));
    });
    volSlider.addEventListener('change', (e) => {
      setVolume(parseFloat(e.target.value));
    });
  }

  document.getElementById('btn-prev')?.addEventListener('click', goToPrevCue);
  document.getElementById('btn-pause')?.addEventListener('click', togglePauseCurrentAudio);
  document.getElementById('btn-fade-in')?.addEventListener('click', fadeInAndPlayCurrentCue);
  document.getElementById('btn-fade')?.addEventListener('click', () => fadeOutAndAdvance());
  document.getElementById('btn-stop')?.addEventListener('click', stopCurrentAudio);
  document.getElementById('btn-next')?.addEventListener('click', goToNextCue);
  document.getElementById('btn-reset')?.addEventListener('click', resetAll);
  document.getElementById('btn-restore-defaults')?.addEventListener('click', restoreAllDefaults);

  document.getElementById('toggle-panel')?.addEventListener('click', () => {
    document.querySelector('.sound-panel')?.classList.toggle('open');
  });

  await initDataAndAudio();
  renderRoteiro();
  renderPresentations();
  renderCueList();
  updateUI();

  const optionalCount = state.cues.filter(c => c.optional).length;
  const missingCount = state.cues.filter(c => c.missing).length;
  const reusedCount = state.cues.filter(c => c.reused).length;
  console.log(`🎭 SHOWRAU 2026 - Sound Cue Controller carregado! (ROTEIRO 3°B)`);
  console.log(`📋 ${state.cues.length} cues (${optionalCount} opcionais, ${reusedCount} reaproveitados, ${missingCount} aguardando MP3)`);
  console.log(`⌨️ Teclas: ESPAÇO=tocar/cortar | P=pausar/retomar | F=fade out | ESC=parar | ←→=navegar/pular | R=reset`);
});
