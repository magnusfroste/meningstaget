/* Meningståget – bygg engelska meningar. Data: 15 uppgifter, 3 nivåer. */
window.MEN = {
  NIVAER: [
    { n: 1, namn: "Nivå 1 – påståenden", intro: "Nivå ett. Bygg meningen på engelska." },
    { n: 2, namn: "Nivå 2 – frågor och nej", intro: "Nivå två. Frågor och meningar som säger nej." },
    { n: 3, namn: "Nivå 3 – plats och tid", intro: "Nivå tre. Längre meningar med plats och tid." }
  ],
  UPPGIFTER: [
    { niva: 1, sv: "Jag gillar äpplen.", ord: ["I", "like", "apples"],
      forklaring: "I like apples. Efter I kommer verbet direkt – ingen hjälp behövs." },
    { niva: 1, sv: "Hon bor i Stockholm.", ord: ["She", "lives", "in", "Stockholm"],
      forklaring: "She lives in Stockholm. Efter she får verbet ett s." },
    { niva: 1, sv: "Vi spelar fotboll.", ord: ["We", "play", "football"],
      forklaring: "We play football. Efter we står verbet utan s." },
    { niva: 1, sv: "Han äter frukost.", ord: ["He", "eats", "breakfast"],
      forklaring: "He eats breakfast. Efter he får verbet ett s, precis som efter she." },
    { niva: 1, sv: "De läser böcker.", ord: ["They", "read", "books"],
      forklaring: "They read books. They är flera, så verbet står utan s." },

    { niva: 2, sv: "Gillar du glass?", ord: ["Do", "you", "like", "ice", "cream"],
      forklaring: "Do you like ice cream? En fråga utan frågeord börjar med Do." },
    { niva: 2, sv: "Jag tycker inte om fisk.", ord: ["I", "do", "not", "like", "fish"],
      forklaring: "I do not like fish. Not står efter do – inte före verbet." },
    { niva: 2, sv: "Var bor du?", ord: ["Where", "do", "you", "live"],
      forklaring: "Where do you live? Frågeordet först, sedan do och personen." },
    { niva: 2, sv: "Vad heter du?", ord: ["What", "is", "your", "name"],
      forklaring: "What is your name? Här behövs inget do, för is är verbet." },
    { niva: 2, sv: "Har du en hund?", ord: ["Do", "you", "have", "a", "dog"],
      forklaring: "Do you have a dog? Have är ett verb, så frågan börjar med Do." },

    { niva: 3, sv: "Hon spelar fotboll på måndagar.", ord: ["She", "plays", "football", "on", "Mondays"],
      forklaring: "She plays football on Mondays. Tiden står sist i meningen." },
    { niva: 3, sv: "Vi åker till skolan med buss.", ord: ["We", "go", "to", "school", "by", "bus"],
      forklaring: "We go to school by bus. Först vart vi åker, sedan hur." },
    { niva: 3, sv: "Han läser en bok i sängen.", ord: ["He", "reads", "a", "book", "in", "bed"],
      forklaring: "He reads a book in bed. Platsen står efter saken han läser." },
    { niva: 3, sv: "De ska åka till London i sommar.", ord: ["They", "will", "go", "to", "London", "this", "summer"],
      forklaring: "They will go to London this summer. Platsen först, tiden sist." },
    { niva: 3, sv: "Jag brukar äta frukost klockan sju.", ord: ["I", "usually", "eat", "breakfast", "at", "seven"],
      forklaring: "I usually eat breakfast at seven. Usually står före verbet, tiden sist." }
  ],
  RATT: ["Rätt!", "Precis!", "Bra byggt!", "Snyggt!"],
  FEL: ["Nästan. Prova ett annat ord.", "Inte riktigt – titta på ordningen."],
  NIVA_KLAR: "Nivån är klar!",
  ALLA_KLARA: "Alla nivåer är klara! Du kan bygga engelska meningar.",
  SLUT: "Du byggde %d av 15 meningar utan fel."
};
