/* =========================================================
   CATÁLOGO DE RECURSOS
   Este é o único arquivo que você precisa editar para publicar
   um novo material. Copie um bloco { ... }, cole no início da
   lista, altere os campos e salve.

   CAMPOS
   titulo     (obrigatório) nome do recurso
   descricao  (obrigatório) uma ou duas frases sobre o recurso
   turma      (obrigatório) uma turma ou uma lista de turmas:
                            Anos Iniciais: "exploradores" | "construtores" | "inovadores"
                            Anos Finais:   "descobridores" | "criadores" | "inventores" | "olimpica"
                            ex.: turma: "criadores"
                            ex.: turma: ["exploradores", "construtores"]
   tipo       (obrigatório) "plano" | "atividade" | "apostila" | "projeto"
                            | "codigo" | "video" | "rubrica" | "apresentacao"
   link       (obrigatório) nome do arquivo enviado (ex.: "sensor-de-luz.pdf") ou endereço externo
   data       (obrigatório) data de publicação no formato "AAAA-MM-DD"
   duracao    (opcional)    ex.: "2 aulas de 50 min"
   bncc       (opcional)    lista de códigos de habilidades da BNCC
   etiquetas  (opcional)    lista de palavras-chave para a busca
   autor      (opcional)    professor(a) responsável, aparece no cartão
   id         (automático)  criado pela Área da equipe; não altere
   extra      (opcional)    { rotulo: "Ver código", link: "..." } segundo botão

   Recursos publicados há menos de 30 dias recebem o selo "Novo".
   Atenção às vírgulas entre os blocos e às aspas nos textos.
   ========================================================= */

/* MODELO PARA COPIAR (apague as barras e asteriscos ao usar)

  {
    titulo: "Nome do recurso",
    descricao: "Uma ou duas frases explicando o que é e para que serve.",
    turma: "criadores",
    tipo: "atividade",
    link: "nome-do-arquivo.pdf",
    data: "2026-09-25",
    duracao: "2 aulas de 50 min",
    etiquetas: ["Arduino", "Sensores"]
  },

*/

const RECURSOS = [
  {
    "id": "natal-dos-blocos-2026-12-01",
    "titulo": "Natal dos Blocos",
    "descricao": "Jogo de programação em blocos ambientado na noite de Natal. Ao ajudar o Noel a recolher e entregar presentes, o estudante monta sequências, usa repetições e condicionais e cria procedimentos, em 5 capítulos e 35 missões. O jogo é bilíngue (inglês e português) e salva o progresso no navegador.",
    "turma": ["exploradores","construtores","inovadores"],
    "tipo": "atividade",
    "link": "natal-dos-blocos.html",
    "data": "2026-12-01",
    "duracao": "4 a 6 aulas de 50 min",
    "etiquetas": ["Programação em blocos", "Pensamento computacional", "Sequências", "Repetições", "Condicionais", "Natal", "Inglês", "Interativo"]
  },
  {
    "id": "batalha-naval-python-2026-10-27",
    "titulo": "Batalha Naval em Python",
    "descricao": "Jogo de programação em que o estudante escreve comandos em Python para definir as coordenadas e afundar os navios. Em cinco missões progressivas, pratica funções, condicionais, laços for e laços aninhados, até montar uma estratégia de busca com funções e listas. O código roda no próprio navegador, a frota é sorteada a cada rodada e o jogo explica os erros em português.",
    "turma": [
      "inventores",
      "olimpica"
    ],
    "tipo": "atividade",
    "link": "batalha-naval-python.html",
    "data": "2026-10-27",
    "duracao": "2 a 3 aulas de 50 min",
    "etiquetas": [
      "Python",
      "Programação",
      "Condicionais",
      "Laços de repetição",
      "Funções",
      "Coordenadas",
      "Estratégia",
      "Pensamento computacional",
      "Jogo",
      "Interativo"
    ]
  },
  {
    "id": "batalha-naval-2026-10-02",
    "titulo": "Batalha Naval",
    "descricao": "Jogo de Batalha Naval contra o computador em que o estudante posiciona sua frota e tenta descobrir onde estão os navios do adversário, comunicando cada jogada por uma coordenada de letra e número. Em todos os níveis, da grade 6 x 6 à 10 x 10, o estudante escolhe quantos navios de cada tipo vão jogar. Na Frota completa, também escolhe como o computador joga, e um painel mostra o raciocínio dele (SE acertou, ENTÃO testa a casa ao lado). Cada rodada começa do zero.",
    "turma": [
      "construtores",
      "inovadores"
    ],
    "tipo": "atividade",
    "link": "batalha-naval.html",
    "data": "2026-10-02",
    "duracao": "1 aula de 60 min",
    "bncc": [
      "EF04CO01",
      "EF05CO04"
    ],
    "etiquetas": [
      "Coordenadas",
      "Grade",
      "Linhas e colunas",
      "Estruturas condicionais",
      "Estratégia",
      "Pensamento computacional",
      "Jogo",
      "Interativo"
    ]
  },
  {
    "id": "elevator-saga-2026-10-01",
    "titulo": "Elevator Saga",
    "descricao": "O Elevator Saga é um jogo em que o estudante escreve código em JavaScript para controlar elevadores em um prédio virtual. A cada desafio, é preciso transportar certo número de pessoas dentro de um limite de tempo ou de movimentos. Os desafios ficam progressivamente mais difíceis, com mais andares, mais elevadores e metas mais exigentes.",
    "turma": "criadores",
    "tipo": "atividade",
    "link": "https://play.elevatorsaga.com/",
    "data": "2026-10-01",
    "etiquetas": [
      "JavaScript",
      "Programação",
      "Algoritmos",
      "Lógica",
      "Jogo",
      "Desafio"
    ]
  },
  {
    "id": "cesta-cheia-2026-10-01",
    "titulo": "Cesta Cheia",
    "descricao": "Jogo de cidadania em que os estudantes levam alimentos do Banco de Alimentos até as casas de um bairro, em três ruas, do amanhecer ao pôr do sol. A cada rua a cesta cresce e o tempo aperta, e a partida termina com orientações para doar de verdade.",
    "turma": [
      "exploradores",
      "construtores",
      "inovadores",
      "descobridores",
      "criadores",
      "inventores",
      "olimpica"
    ],
    "tipo": "atividade",
    "link": "cesta-cheia.html",
    "data": "2026-10-01",
    "duracao": "5 minutos por partida",
    "etiquetas": [
      "Cidadania",
      "Solidariedade",
      "Doação de alimentos",
      "Segurança alimentar",
      "Empatia",
      "ODS 2",
      "Jogo",
      "Interativo"
    ]
  },
  {
    "id": "oficina-de-maquinas-simples-2026-09-29",
    "titulo": "Oficina de Máquinas Simples",
    "descricao": "Laboratório 3D de blocos de montar com 42 peças e uma mesa ampliada de 24 x 24 pinos, que comporta centenas de blocos. Os estudantes constroem e testam alavanca, plano inclinado, polia, roda e eixo, cunha e parafuso, exploram mecanismos com motor (engrenagens, correia, sem-fim, came e biela) e programam um robô com sensor de distância. Inclui 14 missões com perguntas de reflexão. A construção fica salva no navegador.",
    "turma": "exploradores",
    "tipo": "atividade",
    "link": "oficina-maquinas-simples.html",
    "data": "2026-09-29",
    "etiquetas": [
      "Máquinas simples",
      "Alavanca",
      "Plano inclinado",
      "Polia",
      "Roda e eixo",
      "Cunha",
      "Parafuso",
      "Engrenagem",
      "Correia",
      "Came",
      "Biela",
      "Programação em blocos",
      "Sensor",
      "Robótica",
      "Blocos de montar",
      "3D",
      "Interativo"
    ]
  },
  {
    "id": "manual-de-programacao-do-robo-educacional-2026-09-23",
    "titulo": "Manual de Programação do Robô Educacional",
    "descricao": "Guia de estudo com as seis capacidades do robô, a estrutura do código em C++ para Arduino, documentação técnica comentada e um exemplo prático, acompanhado de autoavaliação de progresso.",
    "turma": "olimpica",
    "tipo": "apostila",
    "link": "manual-robo-equipe-olimpica.html",
    "data": "2026-09-23",
    "etiquetas": [
      "Arduino",
      "C++",
      "Debounce",
      "Documentação técnica",
      "Autoavaliação"
    ]
  },
  {
    "titulo": "A Roda dos Segredos: Cifra de César",
    "descricao": "Atividade interativa em que as crianças giram um disco de letras para descobrir como Júlio César escondia mensagens e escrevem seus próprios recados secretos. Inclui o Desafio do Mensageiro, com 50 mensagens para decifrar.",
    "turma": [
      "construtores",
      "inovadores"
    ],
    "tipo": "atividade",
    "link": "cifra-roda.html",
    "data": "2026-09-22",
    "duracao": "1 a 2 aulas",
    "etiquetas": [
      "Criptografia",
      "Cifra de César",
      "Segurança de dados",
      "Roma Antiga",
      "Interativo"
    ],
    "extra": {
      "rotulo": "Desafio do Mensageiro",
      "link": "cifra-desafio.html"
    },
    "id": "a-roda-dos-segredos-cifra-de-cesar-2026-09-22"
  }
];
