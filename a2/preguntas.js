const questions = [

  {
    id: 1,
    type: "text",
    question: "I've paid twice ... mistake.",
    answer: "by",
    full: "I've paid twice by mistake.",
    translation: "He pagado dos veces por error.",
    explanation: "Se usa 'by mistake' para expresar que algo ocurrió por error."
  },

  {
    id: 2,
    type: "text",
    question: "The meeting achieved absolutely nothing. It was a complete ... of time.",
    answer: "waste",
    full: "The meeting achieved absolutely nothing. It was a complete waste of time.",
    translation: "Fue una completa pérdida de tiempo.",
    explanation: "'Waste of time' es una expresión común."
  },

  {
    id: 3,
    type: "mcq",
    question: "A new strategy ... at the moment to improve the situation as soon as possible.",
    options: [
      "is developed",
      "has been developed",
      "is being developed",
      "is be developed"
    ],
    answer: "is being developed",
    full: "A new strategy is being developed at the moment to improve the situation as soon as possible.",
    translation: "Una nueva estrategia está siendo desarrollada.",
    explanation: "Se usa el presente continuo pasivo para acciones en progreso."
  },

  {
    id: 4,
    type: "mcq",
    question: "The PC is broken, but my colleagues promised to ... it.",
    options: ["improve", "build", "repair", "develop"],
    answer: "repair",
    full: "The PC is broken, but my colleagues promised to repair it.",
    translation: "La PC está descompuesta, pero mis colegas prometieron repararla.",
    explanation: "El verbo correcto es 'repair'."
  },

  {
    id: 5,
    type: "mcq",
    question: "You can easily find any information ...",
    options: ["in the web", "over the web", "at the web", "on the web"],
    answer: "on the web",
    full: "You can easily find any information on the web.",
    translation: "Puedes encontrar cualquier información en la web.",
    explanation: "La preposición correcta es 'on the web'."
  },

  {
    id: 6,
    type: "text",
    question: "You got promoted? That's great ... , I'm so happy for you!",
    answer: "news",
    full: "You got promoted? That's great news, I'm so happy for you.",
    translation: "Son excelentes noticias.",
    explanation: "'Great news' es expresión común."
  },

  {
    id: 7,
    type: "text",
    question: "Life was so different a hundred years ...",
    answer: "ago",
    full: "Life was so different a hundred years ago.",
    translation: "La vida era muy diferente hace cien años.",
    explanation: "'Ago' se usa para indicar tiempo pasado desde el presente."
  },

  {
    id: 8,
    type: "text",
    question: "I used to ... jogging every morning when I was younger.",
    answer: "go",
    full: "I used to go jogging every morning when I was younger.",
    translation: "Solía salir a correr cada mañana.",
    explanation: "'Used to' va seguido del verbo en infinitivo."
  },

  {
    id: 9,
    type: "text",
    question: "I've been ... for this company for two years.",
    answer: "working",
    full: "I've been working for this company for two years.",
    translation: "He estado trabajando para esta empresa durante dos años.",
    explanation: "Present perfect continuous."
  },

  {
    id: 10,
    type: "mcq",
    question: "She had a car accident last night because she ... on the phone while driving.",
    options: [
      "talked",
      "had talked",
      "was talking",
      "has been talking"
    ],
    answer: "was talking",
    full: "She was talking on the phone while driving.",
    translation: "Estaba hablando por teléfono mientras conducía.",
    explanation: "Se usa pasado continuo para acciones en progreso."
  },

  {
    id: 11,
    type: "mcq",
    question: "I see ... anyone reading a newspaper now.",
    options: ["frequently", "often", "once a while", "hardly ever"],
    answer: "hardly ever",
    full: "I see hardly ever anyone reading a newspaper now.",
    translation: "Casi nunca veo a alguien leyendo un periódico.",
    explanation: "'Hardly ever' significa 'casi nunca'."
  },

  {
    id: 12,
    type: "mcq",
    question: "It ... me an hour to get to the office.",
    options: ["needs", "keeps", "takes", "drives"],
    answer: "takes",
    full: "It takes me an hour to get to the office.",
    translation: "Me toma una hora llegar a la oficina.",
    explanation: "Estructura: It takes + tiempo."
  },

  {
    id: 13,
    type: "text",
    question: "A: I love dancing. B: So ... I",
    answer: "do",
    full: "So do I.",
    translation: "Yo también.",
    explanation: "Se usa 'So do I' para acordar en positivo."
  },

  {
    id: 14,
    type: "mcq",
    question: "If you talk about swimming, Tim is not ... Tina.",
    options: [
      "so good like",
      "as good as",
      "a better as",
      "son better than"
    ],
    answer: "as good as",
    full: "Tim is not as good as Tina.",
    translation: "Tim no es tan bueno como Tina.",
    explanation: "Comparativo correcto: as + adj + as."
  },

  {
    id: 15,
    type: "text",
    question: "You might not like the house ... once.",
    answer: "at",
    full: "You might not like the house at once.",
    translation: "Puede que no te guste al principio.",
    explanation: "'At once' significa inmediatamente o al principio."
  },

  {
    id: 16,
    type: "text",
    question: "His project is much ... interesting than mine.",
    answer: "more",
    full: "His project is much more interesting than mine.",
    translation: "Su proyecto es mucho más interesante.",
    explanation: "'More' se usa con adjetivos largos."
  },

  {
    id: 17,
    type: "text",
    question: "It's a big decision ... don't you think about it for a few days?",
    answer: "why",
    full: "It's a big decision, why don't you think about it for a few days?",
    translation: "¿Por qué no lo piensas unos días?",
    explanation: "Estructura para sugerencias."
  },

  {
    id: 18,
    type: "text",
    question: "A: I didn't like that film. B: ... did I",
    answer: "Neither",
    full: "Neither did I.",
    translation: "Yo tampoco.",
    explanation: "Se usa 'Neither did I' para acordar en negativo."
  },

  {
    id: 19,
    type: "mcq",
    question: "I can certainly carry a ... suitcase than this one.",
    options: [
      "more heavily",
      "more heavier",
      "heavier",
      "heavily"
    ],
    answer: "heavier",
    full: "I can certainly carry a heavier suitcase than this one.",
    translation: "Puedo cargar una maleta más pesada.",
    explanation: "'Heavier' es el comparativo correcto."
  },

  {
    id: 20,
    type: "text",
    question: "If you are unhappy with the service and wish to make ... you should see the manager.",
    answer: "a complaint",
    full: "If you are unhappy with the service and wish to make a complaint, you should see the manager.",
    translation: "Si deseas presentar una queja, ve con el gerente.",
    explanation: "'Make a complaint' significa presentar una queja."
  }

];
