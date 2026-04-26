// =============================================================================
// IFSA Spanish Language School 2026 - Complete Lesson Plan Data
// Mentors: Diego (México), Camila (Costa Rica)
// 9-Week Mentoring Program for International Students
// =============================================================================

const LESSON_DATA = {
  weeks: [
    // =========================================================================
    // WEEK 1 - Cosas Básicas / Basic Things
    // =========================================================================
    {
      number: 1,
      topic: "Cosas Básicas / Basic Things",
      icon: "📚",
      description: "Alfabeto, pronombres, ser/estar, posesivos, preguntas, tiempos verbales",
      descriptionEn: "Alphabet, pronouns, ser/estar, possessives, questions, verb tenses",
      sessionPlan: {
        warmup: {
          duration: "5-10 min",
          activity: "Ice-breaker: each person says their name, where they are from, and one fun fact about themselves. The mentor demonstrates first in Spanish and then translates to English.",
          activityEs: "Rompe-hielo: cada persona dice su nombre, de donde es, y un dato curioso sobre sí mismo. El mentor demuestra primero en español y luego traduce al inglés.",
          mentorTip: "Keep it light and fun. Speak slowly in English, then translate to Spanish. Write key words in the chat so mentees can see the spelling. Encourage any attempt at Spanish, even if it is just 'Hola'.",
          mentorTipEs: "Mantenlo ligero y divertido. Habla despacio en inglés, luego traduce al español. Escribe palabras clave en el chat para que los mentees vean la ortografía. Anima cualquier intento de español, aunque sea solo 'Hola'."
        },
        topicIntro: {
          duration: "5 min",
          content: "Introduce the Spanish alphabet. Explain that Spanish has 27 letters (including n with tilde). Go through each letter with its Spanish pronunciation. Highlight letters that sound different from English: H is silent, J sounds like English H, LL sounds like Y, R is rolled. Show the vowels: A (ah), E (eh), I (ee), O (oh), U (oo) - they always sound the same in Spanish.",
          contentEs: "Presenta el alfabeto español. Explica que el español tiene 27 letras (incluyendo la ene). Repasa cada letra con su pronunciación en español. Destaca las letras que suenan diferente al inglés: la H es muda, la J suena como la H en inglés, la LL suena como Y, la R se enrolla. Muestra las vocales: A (ah), E (eh), I (ee), O (oh), U (oo) - siempre suenan igual en español."
        },
        dialogue: {
          duration: "5 min",
          content: "Read through the practice dialogue together. One mentor plays Person A, the mentee plays Person B. Then switch roles. Focus on pronunciation and intonation of questions vs statements.",
          contentEs: "Lean el diálogo de práctica juntos. Un mentor hace de Persona A, el mentee hace de Persona B. Luego cambien roles. Enfóquense en la pronunciación y la entonación de preguntas vs afirmaciones."
        },
        mainConversation: {
          duration: "20-25 min",
          content: "Cover the core grammar topics one by one: (1) Subject pronouns - yo, tú, él/ella, nosotros, ustedes, ellos/ellas. Explain 'usted' vs 'tu' for formality. (2) Ser vs Estar - ser for permanent things (identity, origin, profession), estar for temporary things (feelings, location, conditions). Give examples: 'Yo soy estudiante' vs 'Yo estoy cansado'. (3) Possessive adjectives: mi/mis, tu/tus, su/sus, nuestro/nuestros. (4) Question words: qué, quién, dónde, cuándo, cómo, por qué, cuánto. Practice forming simple questions. (5) Brief overview of verb tenses: present, past (preterite), future. Show one example verb 'hablar' conjugated in each tense.",
          contentEs: "Cubran los temas de gramática principales uno por uno: (1) Pronombres personales - yo, tú, él/ella, nosotros, ustedes, ellos/ellas. Explica 'usted' vs 'tu' para formalidad. (2) Ser vs Estar - ser para cosas permanentes (identidad, origen, profesión), estar para cosas temporales (sentimientos, ubicación, condiciones). Da ejemplos: 'Yo soy estudiante' vs 'Yo estoy cansado'. (3) Adjetivos posesivos: mi/mis, tu/tus, su/sus, nuestro/nuestros. (4) Palabras interrogativas: qué, quién, dónde, cuándo, cómo, por qué, cuánto. Practiquen formando preguntas simples. (5) Resumen breve de tiempos verbales: presente, pasado (pretérito), futuro. Muestra un verbo ejemplo 'hablar' conjugado en cada tiempo."
        },
        activity: {
          duration: "10-15 min",
          content: "Ser vs Estar sorting game: The mentor reads a sentence in English and the mentee must decide if the Spanish translation uses 'ser' or 'estar'. Examples: 'I am a student' (ser), 'I am tired' (estar), 'She is from México' (ser), 'He is at home' (estar). Then, the mentee tries to form the full Spanish sentence. End with each mentee spelling their full name in Spanish using the alphabet they learned.",
          contentEs: "Juego de clasificación Ser vs Estar: El mentor lee una oración en inglés y el mentee debe decidir si la traducción al español usa 'ser' o 'estar'. Ejemplos: 'I am a student' (ser), 'I am tired' (estar), 'She is from México' (ser), 'He is at home' (estar). Luego, el mentee intenta formar la oración completa en español. Terminen con cada mentee deletreando su nombre completo en español usando el alfabeto que aprendieron."
        },
        wrapup: {
          duration: "5 min",
          content: "Quick review: ask each mentee to say one thing they learned today. Remind them of the key difference between ser and estar. Preview next week: greetings and feelings. Assign optional homework: practice spelling 5 words in Spanish using the alphabet.",
          contentEs: "Repaso rápido: pide a cada mentee que diga una cosa que aprendió hoy. Recuérdales la diferencia clave entre ser y estar. Anticipa la próxima semana: saludos y sentimientos. Asigna tarea opcional: practicar deletrear 5 palabras en español usando el alfabeto."
        }
      },
      vocabulary: [
        { es: "Hola", en: "Hello" },
        { es: "Adiós", en: "Goodbye" },
        { es: "Yo", en: "I" },
        { es: "Tu", en: "You (informal)" },
        { es: "El / Ella", en: "He / She" },
        { es: "Nosotros", en: "We" },
        { es: "Ustedes", en: "You all (formal)" },
        { es: "Ellos / Ellas", en: "They (masc. / fem.)" },
        { es: "Ser", en: "To be (permanent)" },
        { es: "Estar", en: "To be (temporary)" },
        { es: "Mi / Mis", en: "My (singular / plural)" },
        { es: "Tu / Tus", en: "Your (singular / plural)" },
        { es: "Su / Sus", en: "His/Her/Their (singular / plural)" },
        { es: "Nuestro / Nuestra", en: "Our (masc. / fem.)" },
        { es: "Qué", en: "What" },
        { es: "Quién", en: "Who" },
        { es: "Dónde", en: "Where" },
        { es: "Cuándo", en: "When" },
        { es: "Cómo", en: "How" },
        { es: "Por qué", en: "Why" },
        { es: "Cuánto / Cuánta", en: "How much (masc. / fem.)" },
        { es: "Hablar", en: "To speak" },
        { es: "Comer", en: "To eat" },
        { es: "Vivir", en: "To live" },
        { es: "Presente", en: "Present tense" },
        { es: "Pasado", en: "Past tense" },
        { es: "Futuro", en: "Future tense" }
      ],
      dialogue: {
        title: "Diálogo de práctica: Conociendo lo básico",
        lines: [
          { speaker: "A", es: "Hola, yo soy Ana. ¿Y tú, cómo te llamas?", en: "Hello, I am Ana. And you, what is your name?" },
          { speaker: "B", es: "Hola Ana, yo soy Carlos. ¿De dónde eres?", en: "Hello Ana, I am Carlos. Where are you from?" },
          { speaker: "A", es: "Yo soy de México. ¿Y tú?", en: "I am from México. And you?" },
          { speaker: "B", es: "Yo soy de Colombia. ¿Eres estudiante?", en: "I am from Colombia. Are you a student?" },
          { speaker: "A", es: "Sí, yo soy estudiante. Estoy en mi segundo año.", en: "Yes, I am a student. I am in my second year." },
          { speaker: "B", es: "Yo también soy estudiante. ¿Dónde estás ahora?", en: "I am also a student. Where are you now?" },
          { speaker: "A", es: "Estoy en mi casa. ¿Y tú, dónde estás?", en: "I am at my house. And you, where are you?" },
          { speaker: "B", es: "Estoy en la universidad. ¿Cómo estás hoy?", en: "I am at the university. How are you today?" },
          { speaker: "A", es: "Estoy muy bien, gracias. ¿Y tú?", en: "I am very well, thank you. And you?" },
          { speaker: "B", es: "Estoy bien también. Mucho gusto, Ana.", en: "I am fine too. Nice to meet you, Ana." },
          { speaker: "A", es: "Mucho gusto, Carlos. Hasta luego.", en: "Nice to meet you, Carlos. See you later." }
        ]
      },
      activities: [
        "Ser vs Estar Sorting Game: Mentor reads 10 English sentences and the mentee categorizes each as 'ser' or 'estar', then attempts to form the full Spanish sentence. Keep score and celebrate correct answers.",
        "Alphabet Spelling Bee: Each mentee spells their full name, their country, and their favorite food using the Spanish alphabet names for each letter. The mentor helps with pronunciation.",
        "Pronoun Swap: Mentor says a sentence with one pronoun (e.g., 'Yo soy estudiante') and the mentee must change it to a different pronoun (e.g., 'Ella es estudiante'), adjusting the verb form if needed."
      ],
      mentorNotes: "This is the foundation week. Do not rush through the grammar. It is more important that mentees understand the concept of ser vs estar than memorize all conjugations. Use lots of examples from daily life. If a mentee seems overwhelmed, focus on ser vs estar and pronouns only, and save the rest for review in later weeks.",
      mentorNotesEs: "Esta es la semana de fundamentos. No apresures la gramática. Es más importante que los mentees entiendan el concepto de ser vs estar que memorizar todas las conjugaciones. Usa muchos ejemplos de la vida diaria. Si un mentee parece abrumado, enfócate solo en ser vs estar y pronombres, y guarda el resto para repasar en semanas posteriores.",
      camilaNotes: "Camila, for this week focus on explaining with examples rather than grammar rules. You can say: 'Ser is like your ID card - things that do not change. Estar is like your mood today - things that change.' If you need to explain something in English and are not sure of the word, it is okay to use simple English or even show a picture. Write key words in the chat so students can see spelling.",
      camilaNotesEs: "Camila, para esta semana enfócate en explicar con ejemplos en vez de reglas gramaticales. Puedes decir: 'Ser es como tu tarjeta de identidad - cosas que no cambian. Estar es como tu estado de ánimo hoy - cosas que cambian.' Si necesitas explicar algo en inglés y no estás segura de la palabra, está bien usar inglés simple o incluso mostrar una imagen. Escribe las palabras clave en el chat para que los estudiantes vean la ortografía.",
      competencies: [
        "Can recite the Spanish alphabet and spell words letter by letter",
        "Can identify and use subject pronouns (yo, tú, él, ella, nosotros, ustedes, ellos)",
        "Can distinguish when to use ser vs estar with at least 70% accuracy",
        "Can form simple sentences using ser and estar",
        "Can use possessive adjectives (mi, tu, su) in basic sentences",
        "Can recognize and use basic question words (qué, quién, dónde, cómo)"
      ],
      competenciesEs: [
        "Puede recitar el alfabeto español y deletrear palabras letra por letra",
        "Puede identificar y usar pronombres personales (yo, tú, él, ella, nosotros, ustedes, ellos)",
        "Puede distinguir cuando usar ser vs estar con al menos 70% de precisión",
        "Puede formar oraciones simples usando ser y estar",
        "Puede usar adjetivos posesivos (mi, tu, su) en oraciones básicas",
        "Puede reconocer y usar palabras interrogativas básicas (qué, quién, dónde, cómo)"
      ]
    },

    // =========================================================================
    // WEEK 2 - Saludos / Greetings
    // =========================================================================
    {
      number: 2,
      topic: "Saludos / Greetings",
      icon: "👋",
      description: "Buenos días, tardes, noches, cómo estás, sentimientos, despedidas",
      descriptionEn: "Good morning, afternoon, evening, how are you, feelings, farewells",
      sessionPlan: {
        warmup: {
          duration: "5-10 min",
          activity: "Quick review of Week 1: each mentee says one sentence using ser and one using estar. Then, the mentor greets each mentee in Spanish and they try to respond naturally.",
          activityEs: "Repaso rápido de la Semana 1: cada mentee dice una oración usando ser y una usando estar. Luego, el mentor saluda a cada mentee en español y ellos intentan responder de forma natural.",
          mentorTip: "Start the session by greeting everyone in Spanish only. Say 'Buenos días!' or 'Buenas tardes!' depending on the time. Even if mentees do not understand everything, it sets the tone. Then switch to bilingual mode for the lesson.",
          mentorTipEs: "Comienza la sesión saludando a todos solo en español. Di '¡Buenos días!' o '¡Buenas tardes!' dependiendo de la hora. Aunque los mentees no entiendan todo, establece el tono. Luego cambia al modo bilingüe para la lección."
        },
        topicIntro: {
          duration: "5 min",
          content: "Explain that greetings in Spanish change based on time of day: 'Buenos días' (morning until noon), 'Buenas tardes' (noon until evening), 'Buenas noches' (evening/night - also used as goodbye at night). Explain the formal vs informal distinction: 'Cómo estás?' (informal) vs 'Cómo está usted?' (formal). Introduce the concept that feelings vocabulary connects directly to the verb estar.",
          contentEs: "Explica que los saludos en español cambian según la hora del día: 'Buenos días' (mañana hasta mediodía), 'Buenas tardes' (mediodía hasta la noche), 'Buenas noches' (noche - también se usa como despedida en la noche). Explica la distinción formal vs informal: 'Cómo estás?' (informal) vs 'Cómo está usted?' (formal). Introduce el concepto de que el vocabulario de sentimientos se conecta directamente con el verbo estar."
        },
        dialogue: {
          duration: "5 min",
          content: "Practice the greeting dialogue. Mentor and mentee alternate roles. Focus on natural intonation - greetings should sound warm and friendly, not robotic. Practice the rising intonation on questions like 'Cómo estás?'",
          contentEs: "Practiquen el diálogo de saludos. Mentor y mentee alternan roles. Enfóquense en la entonación natural - los saludos deben sonar cálidos y amigables, no robóticos. Practiquen la entonación ascendente en preguntas como '¿Cómo estás?'"
        },
        mainConversation: {
          duration: "20-25 min",
          content: "Deep dive into feelings and emotions vocabulary. (1) Basic feelings: bien, mal, más o menos, regular. (2) Expanded feelings: cansado/cansada, feliz, triste, enojado/enojada, nervioso/nerviosa, emocionado/emocionada, enfermo/enferma, hambriento, sediento. (3) Explain masculine/feminine endings: -o for masculine, -a for feminine. Some words like 'feliz' and 'triste' do not change. (4) Practice full responses: 'Estoy bien, gracias' / 'Estoy un poco cansado' / 'Estoy muy feliz hoy'. (5) Farewell expressions: adiós, hasta luego, hasta mañana, nos vemos, chao, que te vaya bien.",
          contentEs: "Profundización en vocabulario de sentimientos y emociones. (1) Sentimientos básicos: bien, mal, más o menos, regular. (2) Sentimientos ampliados: cansado/cansada, feliz, triste, enojado/enojada, nervioso/nerviosa, emocionado/emocionada, enfermo/enferma, hambriento, sediento. (3) Explica terminaciones masculino/femenino: -o para masculino, -a para femenino. Algunas palabras como 'feliz' y 'triste' no cambian. (4) Práctica respuestas completas: 'Estoy bien, gracias' / 'Estoy un poco cansado' / 'Estoy muy feliz hoy'. (5) Expresiones de despedida: adiós, hasta luego, hasta mañana, nos vemos, chao, que te vaya bien."
        },
        activity: {
          duration: "10-15 min",
          content: "Feelings Charades: Mentor acts out a feeling (using facial expressions and gestures on camera) and the mentee must say the feeling in Spanish. Then reverse - the mentee says a feeling word and the mentor acts it out to confirm understanding. End with a roleplay: mentee pretends to meet the mentor for the first time at IFSA and must greet, ask how they are, respond with their own feeling, and say goodbye.",
          contentEs: "Charadas de Sentimientos: El mentor actúa un sentimiento (usando expresiones faciales y gestos en cámara) y el mentee debe decir el sentimiento en español. Luego al revés - el mentee dice una palabra de sentimiento y el mentor la actúa para confirmar comprensión. Terminen con un juego de roles: el mentee finge conocer al mentor por primera vez en IFSA y debe saludar, preguntar cómo está, responder con su propio sentimiento, y despedirse."
        },
        wrapup: {
          duration: "5 min",
          content: "Each mentee must do a complete greeting sequence without help: greet based on time of day, ask how the other person is, respond to how they are, and say goodbye. Preview next week: introducing yourself in detail. Optional homework: greet someone in Spanish every day this week (a friend, a mirror, anyone).",
          contentEs: "Cada mentee debe hacer una secuencia completa de saludo sin ayuda: saludar según la hora del día, preguntar cómo está la otra persona, responder cómo están, y despedirse. Anticipa la próxima semana: presentarse en detalle. Tarea opcional: saludar a alguien en español todos los días de esta semana (un amigo, un espejo, cualquier persona)."
        }
      },
      vocabulary: [
        { es: "Buenos días", en: "Good morning" },
        { es: "Buenas tardes", en: "Good afternoon" },
        { es: "Buenas noches", en: "Good evening / Good night" },
        { es: "¿Cómo estás?", en: "How are you? (informal)" },
        { es: "¿Cómo está usted?", en: "How are you? (formal)" },
        { es: "Bien", en: "Good / Well" },
        { es: "Muy bien", en: "Very good / Very well" },
        { es: "Mal", en: "Bad" },
        { es: "Más o menos", en: "So-so" },
        { es: "Regular", en: "Okay / Average" },
        { es: "Cansado / Cansada", en: "Tired (masc. / fem.)" },
        { es: "Feliz", en: "Happy" },
        { es: "Triste", en: "Sad" },
        { es: "Enojado / Enojada", en: "Angry (masc. / fem.)" },
        { es: "Nervioso / Nerviosa", en: "Nervous (masc. / fem.)" },
        { es: "Emocionado / Emocionada", en: "Excited (masc. / fem.)" },
        { es: "Enfermo / Enferma", en: "Sick (masc. / fem.)" },
        { es: "Hambriento / Hambrienta", en: "Hungry (masc. / fem.)" },
        { es: "Sediento / Sedienta", en: "Thirsty (masc. / fem.)" },
        { es: "Adiós", en: "Goodbye" },
        { es: "Hasta luego", en: "See you later" },
        { es: "Hasta mañana", en: "See you tomorrow" },
        { es: "Nos vemos", en: "See you (casual)" },
        { es: "Chao", en: "Bye (casual)" },
        { es: "Que te vaya bien", en: "Hope it goes well for you" },
        { es: "Gracias", en: "Thank you" },
        { es: "Por favor", en: "Please" }
      ],
      dialogue: {
        title: "Diálogo de práctica: Saludos y sentimientos",
        lines: [
          { speaker: "A", es: "¡Buenos días! ¿Cómo estás?", en: "Good morning! How are you?" },
          { speaker: "B", es: "¡Buenos días! Estoy muy bien, gracias. ¿Y tú?", en: "Good morning! I am very well, thank you. And you?" },
          { speaker: "A", es: "Estoy un poco cansado hoy. Trabajé mucho ayer.", en: "I am a little tired today. I worked a lot yesterday." },
          { speaker: "B", es: "Lo siento. Espero que puedas descansar hoy.", en: "I am sorry. I hope you can rest today." },
          { speaker: "A", es: "Gracias. Oye, ¿cómo está tu familia?", en: "Thank you. Hey, how is your family?" },
          { speaker: "B", es: "Están bien, gracias por preguntar. Mi mamá está muy feliz porque es su cumpleaños.", en: "They are fine, thanks for asking. My mom is very happy because it is her birthday." },
          { speaker: "A", es: "¡Qué bien! ¡Feliz cumpleaños a ella!", en: "How nice! Happy birthday to her!" },
          { speaker: "B", es: "¡Gracias! Bueno, me tengo que ir. ¡Hasta luego!", en: "Thank you! Well, I have to go. See you later!" },
          { speaker: "A", es: "¡Hasta luego! ¡Que te vaya bien!", en: "See you later! Hope it goes well for you!" },
          { speaker: "B", es: "¡Igualmente! ¡Chao!", en: "Likewise! Bye!" }
        ]
      },
      activities: [
        "Feelings Charades: Take turns acting out emotions on camera. The other person must guess the feeling in Spanish. Keep score - try to guess 10 feelings correctly. Include both basic (bien, mal) and advanced (emocionado, nervioso) feelings.",
        "Time-of-Day Greeting Challenge: Mentor says a time (e.g., '8:00 AM', '3:00 PM', '9:00 PM') and the mentee must respond with the correct greeting (Buenos días, Buenas tardes, or Buenas noches). Go through 10 different times quickly.",
        "Full Conversation Roleplay: Mentee must conduct a complete greeting conversation from start to finish without English. Scenario: You meet your new neighbor in the hallway of your apartment building. Greet them, ask how they are, share how you are, and say goodbye."
      ],
      mentorNotes: "Greetings are the most immediately useful topic. After this week, mentees should feel comfortable walking into any Spanish-speaking situation and at minimum saying hello and goodbye. Emphasize that 'Buenas noches' is used both as a greeting (when you arrive somewhere at night) and as a farewell (when leaving at night). In some countries, people use 'Buen día' (singular) instead of 'Buenos días' - you can mention this as a fun fact.",
      mentorNotesEs: "Los saludos son el tema más inmediatamente útil. Después de esta semana, los mentees deben sentirse cómodos entrando en cualquier situación de habla hispana y al menos diciendo hola y adiós. Enfatiza que 'Buenas noches' se usa tanto como saludo (cuando llegas a un lugar de noche) como despedida (cuando te vas de noche). En algunos países, la gente usa 'Buen día' (singular) en vez de 'Buenos días' - puedes mencionarlo como dato curioso.",
      camilaNotes: "Camila, this is a great week for you because greetings are natural and conversational. You can teach a lot just by having a normal conversation. When explaining feelings, you can point to yourself and show the emotion on your face while saying the word. If you are not sure how to explain 'más o menos' in English, you can show with your hand a 'so-so' gesture (hand flat, tilting side to side). The English phrase is 'so-so' or 'more or less'.",
      camilaNotesEs: "Camila, esta es una gran semana para ti porque los saludos son naturales y conversacionales. Puedes enseñar mucho solo teniendo una conversación normal. Cuando expliques sentimientos, puedes apuntarte a ti misma y mostrar la emoción en tu cara mientras dices la palabra. Si no estás segura de cómo explicar 'más o menos' en inglés, puedes mostrar con tu mano un gesto de 'so-so' (mano plana, inclinándose de lado a lado). La frase en inglés es 'so-so' o 'more or less'.",
      competencies: [
        "Can greet someone appropriately based on the time of day",
        "Can ask 'How are you?' in both formal and informal ways",
        "Can respond with at least 5 different feelings in Spanish",
        "Can use estar correctly with feelings vocabulary",
        "Can distinguish masculine and feminine adjective endings for feelings",
        "Can say goodbye using at least 3 different farewell expressions",
        "Can conduct a complete greeting-to-farewell conversation in Spanish"
      ],
      competenciesEs: [
        "Puede saludar a alguien apropiadamente según la hora del día",
        "Puede preguntar 'Cómo estás?' de forma formal e informal",
        "Puede responder con al menos 5 sentimientos diferentes en español",
        "Puede usar estar correctamente con vocabulario de sentimientos",
        "Puede distinguir terminaciones de adjetivos masculinos y femeninos para sentimientos",
        "Puede despedirse usando al menos 3 expresiones de despedida diferentes",
        "Puede conducir una conversación completa de saludo a despedida en español"
      ]
    },

    // =========================================================================
    // WEEK 3 - Presentación Personal / Self Introduction
    // =========================================================================
    {
      number: 3,
      topic: "Presentación Personal / Self Introduction",
      icon: "🙋",
      description: "Nombre, edad, país, ciudad, universidad, carrera, fechas, situación de vivienda",
      descriptionEn: "Name, age, country, city, university, major, dates, living situation",
      sessionPlan: {
        warmup: {
          duration: "5-10 min",
          activity: "Greet each mentee in Spanish and have a short exchange about how everyone is feeling today. Use only Spanish for greetings (review from Week 2). Then, each person introduces themselves in English the way they normally would - this sets the stage for learning to do it in Spanish.",
          activityEs: "Saluda a cada mentee en español y ten un breve intercambio sobre cómo se sienten todos hoy. Usa solo español para los saludos (repaso de la Semana 2). Luego, cada persona se presenta en inglés como normalmente lo haría - esto prepara el escenario para aprender a hacerlo en español.",
          mentorTip: "After each person introduces themselves in English, repeat the key information in Spanish. For example, if someone says 'I am 20 years old', immediately say 'Tengo veinte años'. This helps them hear the Spanish version of what they just said.",
          mentorTipEs: "Después de que cada persona se presente en inglés, repite la información clave en español. Por ejemplo, si alguien dice 'I am 20 years old', inmediatamente di 'Tengo veinte años'. Esto les ayuda a escuchar la versión en español de lo que acaban de decir."
        },
        topicIntro: {
          duration: "5 min",
          content: "Explain how self-introductions work in Spanish. Key structures: 'Me llamo...' or 'Mi nombre es...' (My name is...), 'Tengo X años' (I am X years old - literally 'I have X years'), 'Soy de...' (I am from...), 'Vivo en...' (I live in...), 'Estudio en...' (I study at...), 'Mi carrera es...' (My major is...). Highlight the important cultural note: in Spanish we say 'Tengo X años' (I have X years), not 'Soy X años'. Also explain the DD/MM/YYYY date format used in Spanish-speaking countries.",
          contentEs: "Explica cómo funcionan las presentaciones personales en español. Estructuras clave: 'Me llamo...' o 'Mi nombre es...' (My name is...), 'Tengo X años' (I am X years old - literalmente 'Tengo X años'), 'Soy de...' (I am from...), 'Vivo en...' (I live in...), 'Estudio en...' (I study at...), 'Mi carrera es...' (My major is...). Destaca la nota cultural importante: en español decimos 'Tengo X años' (I have X years), no 'Soy X años'. También explica el formato de fecha DD/MM/AAAA usado en países hispanohablantes."
        },
        dialogue: {
          duration: "5 min",
          content: "Read through the introduction dialogue. One person plays the new student, the other plays someone they are meeting for the first time at university. Focus on the flow of information: name, age, origin, studies, living situation.",
          contentEs: "Lean el diálogo de presentación. Una persona hace de estudiante nuevo, la otra hace de alguien que conocen por primera vez en la universidad. Enfóquense en el flujo de información: nombre, edad, origen, estudios, situación de vivienda."
        },
        mainConversation: {
          duration: "20-25 min",
          content: "Practice building each mentee's personal introduction in Spanish. Go step by step: (1) Name: 'Me llamo [name]' or 'Mi nombre es [name]'. (2) Age: 'Tengo [number] años'. Practice numbers needed for their ages. (3) Country and city: 'Soy de [country]. Soy de la ciudad de [city].' Practice their specific countries: Nigeria, Alemania (Germany), Francia (France), Turquía (Turkey). (4) University: 'Estudio en [university name]. Mi carrera es [major].' (5) Dates: Practice saying birthdays. Day/month format: 'Mi cumpleaños es el [day] de [month].' Go through months of the year. (6) Living situation: 'Vivo en un apartamento / una residencia / con mi familia.' Each mentee writes and practices their own complete introduction.",
          contentEs: "Practiquen construyendo la presentación personal de cada mentee en español. Paso a paso: (1) Nombre: 'Me llamo [nombre]' o 'Mi nombre es [nombre]'. (2) Edad: 'Tengo [número] años'. Practiquen los números necesarios para sus edades. (3) País y ciudad: 'Soy de [país]. Soy de la ciudad de [ciudad].' Practiquen sus países específicos: Nigeria, Alemania, Francia, Turquía. (4) Universidad: 'Estudio en [nombre de universidad]. Mi carrera es [carrera].' (5) Fechas: Practiquen diciendo cumpleaños. Formato día/mes: 'Mi cumpleaños es el [día] de [mes].' Repasen los meses del año. (6) Situación de vivienda: 'Vivo en un apartamento / una residencia / con mi familia.' Cada mentee escribe y práctica su propia presentación completa."
        },
        activity: {
          duration: "10-15 min",
          content: "Two activities: (1) Personal Introduction Presentation: Each mentee delivers their complete self-introduction in Spanish without reading notes. The mentor and other mentee ask follow-up questions in Spanish. (2) Interview Game: Mentees interview each other in Spanish using the question forms they learned. They must find out: name, age, country, city, university, major, and birthday of the other person, then report back to the mentor what they learned.",
          contentEs: "Dos actividades: (1) Presentación personal: Cada mentee hace su presentación completa en español sin leer notas. El mentor y el otro mentee hacen preguntas de seguimiento en español. (2) Juego de entrevista: Los mentees se entrevistan mutuamente en español usando las formas de preguntas que aprendieron. Deben averiguar: nombre, edad, país, ciudad, universidad, carrera, y cumpleaños de la otra persona, luego reportar al mentor lo que aprendieron."
        },
        wrapup: {
          duration: "5 min",
          content: "Each mentee delivers their final polished introduction. Give specific compliments and gentle corrections. Preview next week: talking about family and people around you. Optional homework: record yourself saying your introduction in Spanish and listen back.",
          contentEs: "Cada mentee hace su presentación final pulida. Da cumplidos específicos y correcciones gentiles. Anticipa la próxima semana: hablar de familia y personas a tu alrededor. Tarea opcional: grábate diciendo tu presentación en español y escúchate de vuelta."
        }
      },
      vocabulary: [
        { es: "Me llamo...", en: "My name is... (I call myself...)" },
        { es: "Mi nombre es...", en: "My name is..." },
        { es: "Tengo... años", en: "I am... years old (I have... years)" },
        { es: "Soy de...", en: "I am from..." },
        { es: "Vivo en...", en: "I live in..." },
        { es: "Estudio en...", en: "I study at..." },
        { es: "Mi carrera es...", en: "My major is..." },
        { es: "Mi cumpleaños es...", en: "My birthday is..." },
        { es: "Enero", en: "January" },
        { es: "Febrero", en: "February" },
        { es: "Marzo", en: "March" },
        { es: "Abril", en: "April" },
        { es: "Mayo", en: "May" },
        { es: "Junio", en: "June" },
        { es: "Julio", en: "July" },
        { es: "Agosto", en: "August" },
        { es: "Septiembre", en: "September" },
        { es: "Octubre", en: "October" },
        { es: "Noviembre", en: "November" },
        { es: "Diciembre", en: "December" },
        { es: "Nigeria", en: "Nigeria" },
        { es: "Alemania", en: "Germany" },
        { es: "Francia", en: "France" },
        { es: "Turquía", en: "Turkey" },
        { es: "México", en: "México" },
        { es: "Costa Rica", en: "Costa Rica" },
        { es: "Apartamento", en: "Apartment" },
        { es: "Residencia", en: "Dormitory / Residence" },
        { es: "Universidad", en: "University" }
      ],
      dialogue: {
        title: "Diálogo de práctica: Presentaciones",
        lines: [
          { speaker: "A", es: "¡Hola! Mucho gusto. Me llamo Sofía. ¿Cómo te llamas?", en: "Hello! Nice to meet you. My name is Sofia. What is your name?" },
          { speaker: "B", es: "Mucho gusto, Sofía. Me llamo Pedro. ¿De dónde eres?", en: "Nice to meet you, Sofia. My name is Pedro. Where are you from?" },
          { speaker: "A", es: "Soy de Francia, de la ciudad de París. ¿Y tú?", en: "I am from France, from the city of París. And you?" },
          { speaker: "B", es: "Soy de Turquía, de Estambul. ¿Cuántos años tienes?", en: "I am from Turkey, from Istanbul. How old are you?" },
          { speaker: "A", es: "Tengo veintiún años. ¿Y tú?", en: "I am twenty-one years old. And you?" },
          { speaker: "B", es: "Tengo veintidós años. ¿Qué estudias?", en: "I am twenty-two years old. What do you study?" },
          { speaker: "A", es: "Estudio ingeniería en la Universidad de París. ¿Y tú, qué estudias?", en: "I study engineering at the University of París. And you, what do you study?" },
          { speaker: "B", es: "Estudio economía en la Universidad de Estambul. ¿Dónde vives aquí?", en: "I study economics at the University of Istanbul. Where do you live here?" },
          { speaker: "A", es: "Vivo en una residencia estudiantil cerca de la universidad. ¿Y tú?", en: "I live in a student dormitory near the university. And you?" },
          { speaker: "B", es: "Vivo en un apartamento con un compañero de cuarto. ¿Cuándo es tu cumpleaños?", en: "I live in an apartment with a roommate. When is your birthday?" },
          { speaker: "A", es: "Mi cumpleaños es el quince de marzo. ¿Y el tuyo?", en: "My birthday is March fifteenth. And yours?" },
          { speaker: "B", es: "El mío es el ocho de noviembre. ¡Fue un placer conocerte, Sofía!", en: "Mine is November eighth. It was a pleasure to meet you, Sofia!" },
          { speaker: "A", es: "¡Igualmente, Pedro! ¡Nos vemos en clase!", en: "Likewise, Pedro! See you in class!" }
        ]
      },
      activities: [
        "My Introduction Presentation: Each mentee prepares and delivers a 30-60 second self-introduction in Spanish covering all key points (name, age, country, city, university, major, birthday, living situation). Record it if possible so they can review later.",
        "Interview Game: Mentees pair up and interview each other using only Spanish questions. They must find out at least 6 facts about the other person, then report to the group: 'El/Ella se llama... Tiene... años. Es de...'",
        "Birthday Calendar: Everyone practices saying their birthday in the DD/MM format. Then, try to put everyone's birthday in chronological order, saying each date aloud in Spanish."
      ],
      mentorNotes: "This is a very practical week. Every mentee should leave with a polished self-introduction they can use in real life. Help them with the specific vocabulary for their own country, city, and major - these are words they will use constantly. Common mistake to watch for: 'Soy veinte años' instead of 'Tengo veinte años'. Remind them that Spanish uses 'tener' (to have) for age, not 'ser' (to be).",
      mentorNotesEs: "Esta es una semana muy práctica. Cada mentee debe irse con una presentación personal pulida que puedan usar en la vida real. Ayúdalos con el vocabulario específico para su propio país, ciudad y carrera - estas son palabras que usarán constantemente. Error común a vigilar: 'Soy veinte años' en vez de 'Tengo veinte años'. Recuérdales que el español usa 'tener' (to have) para la edad, no 'ser' (to be).",
      camilaNotes: "Camila, this week is very personal and fun. Help each mentee build THEIR introduction. For Juliette (France), you can mention that 'Francia' is an easy word. For Ahmet (Turkey), explain that 'Turquía' is how we say Turkey in Spanish. When explaining 'Tengo X años' in English, say: 'In Spanish, we do not say I am 20 years old. We say I HAVE 20 years. Tengo = I have.' Use your hands to show the difference: point to yourself for 'soy' and cup your hands for 'tengo'.",
      camilaNotesEs: "Camila, esta semana es muy personal y divertida. Ayuda a cada mentee a construir SU presentación. Para Juliette (Francia), puedes mencionar que 'Francia' es una palabra fácil. Para Ahmet (Turquía), explica que 'Turquía' es como decimos Turkey en español. Cuando expliques 'Tengo X años' en inglés, di: 'In Spanish, we do not say I am 20 years old. We say I HAVE 20 years. Tengo = I have.' Usa tus manos para mostrar la diferencia: apunta a ti misma para 'soy' y acuna tus manos para 'tengo'.",
      competencies: [
        "Can introduce themselves in Spanish with name, age, and country",
        "Can correctly use 'Tengo X años' for age (not 'Soy X años')",
        "Can say their country of origin and city in Spanish",
        "Can state their university and major in Spanish",
        "Can say their birthday using the DD/MM format in Spanish",
        "Can describe their living situation in a simple sentence",
        "Can ask someone else the same introduction questions in Spanish",
        "Can deliver a complete 30-second self-introduction without notes"
      ],
      competenciesEs: [
        "Puede presentarse en español con nombre, edad y país",
        "Puede usar correctamente 'Tengo X años' para la edad (no 'Soy X años')",
        "Puede decir su país de origen y ciudad en español",
        "Puede decir su universidad y carrera en español",
        "Puede decir su cumpleaños usando el formato DD/MM en español",
        "Puede describir su situación de vivienda en una oración simple",
        "Puede hacerle a alguien más las mismas preguntas de presentación en español",
        "Puede hacer una presentación personal completa de 30 segundos sin notas"
      ]
    },

    // =========================================================================
    // WEEK 4 - La Gente / People
    // =========================================================================
    {
      number: 4,
      topic: "La Gente / People",
      icon: "👨‍👩‍👧‍👦",
      description: "Familia, mascotas, ocupaciones, descripciones de personas",
      descriptionEn: "Family, pets, occupations, describing people",
      sessionPlan: {
        warmup: {
          duration: "5-10 min",
          activity: "Each mentee gives their full self-introduction from last week (review). Then the mentor shows a family photo (real or from the internet) and asks 'Quién es?' (Who is this?) for each person, introducing family vocabulary naturally.",
          activityEs: "Cada mentee hace su presentación personal completa de la semana pasada (repaso). Luego el mentor muestra una foto familiar (real o de internet) y pregunta '¿Quién es?' (Who is this?) para cada persona, introduciendo vocabulario familiar de forma natural.",
          mentorTip: "If comfortable, share a real photo of your own family. This makes the lesson personal and engaging. Point to each person and say 'Este es mi papá, esta es mi mamá, este es mi hermano...' Students love learning about their mentor's life.",
          mentorTipEs: "Si te sientes cómodo, comparte una foto real de tu propia familia. Esto hace la lección personal y atractiva. Apunta a cada persona y di 'Este es mi papá, esta es mi mamá, este es mi hermano...' A los estudiantes les encanta aprender sobre la vida de su mentor."
        },
        topicIntro: {
          duration: "5 min",
          content: "Introduce family vocabulary in groups: (1) Immediate family: padre/papa, madre/mama, hermano/hermana, hijo/hija. (2) Extended family: abuelo/abuela, tío/tía, primo/prima, sobrino/sobrina. (3) Explain that many family words have masculine (-o) and feminine (-a) forms. (4) Briefly introduce occupations: explain that many end in -o/-a (arquitecto/arquitecta) while some end in -e or -ista and do not change (estudiante, artista). (5) Show how to talk about pets: 'Tengo un perro/gato. Se llama...'",
          contentEs: "Introduce vocabulario familiar en grupos: (1) Familia inmediata: padre/papa, madre/mama, hermano/hermana, hijo/hija. (2) Familia extendida: abuelo/abuela, tío/tía, primo/prima, sobrino/sobrina. (3) Explica que muchas palabras familiares tienen formas masculinas (-o) y femeninas (-a). (4) Introduce brevemente ocupaciones: explica que muchas terminan en -o/-a (arquitecto/arquitecta) mientras que algunas terminan en -e o -ista y no cambian (estudiante, artista). (5) Muestra cómo hablar de mascotas: 'Tengo un perro/gato. Se llama...'"
        },
        dialogue: {
          duration: "5 min",
          content: "Practice two short dialogues: one about siblings and family, and one about pets. Focus on using 'tener' (to have) correctly: 'Tengo dos hermanos', 'No tengo mascotas'. Practice the question 'Tienes hermanos?' and 'Tienes mascotas?'",
          contentEs: "Practiquen dos diálogos cortos: uno sobre hermanos y familia, y uno sobre mascotas. Enfóquense en usar 'tener' (to have) correctamente: 'Tengo dos hermanos', 'No tengo mascotas'. Practiquen las preguntas '¿Tienes hermanos?' y '¿Tienes mascotas?'"
        },
        mainConversation: {
          duration: "20-25 min",
          content: "Deep dive into three áreas: (1) Family: Each mentee describes their own family in Spanish. Help them build sentences like 'Tengo un hermano y una hermana. Mi hermano se llama... Él tiene... años. Mi papa es... Mi mama es...' (2) Occupations: Go through common occupations and have each mentee say what their parents or family members do: arquitecto, fotógrafo, estudiante, profesor, doctor, enfermero, ingeniero, abogado, cocinero, policía, bombero, piloto, músico, artista, dentista, veterinario. (3) Pets: Discuss pets - 'Tengo un perro que se llama Max. Es grande y café.' or 'No tengo mascotas pero quiero un gato.' Practice describing pets with adjectives: grande, pequeño, bonito, viejo, joven.",
          contentEs: "Profundización en tres áreas: (1) Familia: Cada mentee describe su propia familia en español. Ayúdalos a construir oraciones como 'Tengo un hermano y una hermana. Mi hermano se llama... Él tiene... años. Mi papá es... Mi mamá es...' (2) Ocupaciones: Repasa ocupaciones comunes y que cada mentee diga qué hacen sus padres o familiares: arquitecto, fotógrafo, estudiante, profesor, doctor, enfermero, ingeniero, abogado, cocinero, policía, bombero, piloto, músico, artista, dentista, veterinario. (3) Mascotas: Hablen de mascotas - 'Tengo un perro que se llama Max. Es grande y café.' o 'No tengo mascotas pero quiero un gato.' Practiquen describiendo mascotas con adjetivos: grande, pequeño, bonito, viejo, joven."
        },
        activity: {
          duration: "10-15 min",
          content: "Family Tree Drawing: Each mentee draws a quick family tree (on paper or screen share) and describes each person in Spanish: their name, age, relation, and occupation. The other mentee and mentor ask questions about the family members. Then, Occupation Guessing Game: mentor describes what a person does without saying the job title, and the mentee guesses the occupation in Spanish.",
          contentEs: "Árbol Genealógico: Cada mentee dibuja un árbol genealógico rápido (en papel o compartiendo pantalla) y describe a cada persona en español: su nombre, edad, relación y ocupación. El otro mentee y el mentor hacen preguntas sobre los familiares. Luego, Juego de Adivinar Ocupaciones: el mentor describe lo que una persona hace sin decir el título del trabajo, y el mentee adivina la ocupación en español."
        },
        wrapup: {
          duration: "5 min",
          content: "Each mentee says three sentences about their family and one about a pet (real or imaginary). Preview next week: numbers and money. Optional homework: write a short paragraph (3-5 sentences) about your family in Spanish.",
          contentEs: "Cada mentee dice tres oraciones sobre su familia y una sobre una mascota (real o imaginaria). Anticipa la próxima semana: números y dinero. Tarea opcional: escribir un párrafo corto (3-5 oraciones) sobre tu familia en español."
        }
      },
      vocabulary: [
        { es: "Padre / Papá", en: "Father / Dad" },
        { es: "Madre / Mamá", en: "Mother / Mom" },
        { es: "Hermano / Hermana", en: "Brother / Sister" },
        { es: "Hijo / Hija", en: "Son / Daughter" },
        { es: "Abuelo / Abuela", en: "Grandfather / Grandmother" },
        { es: "Tío / Tía", en: "Uncle / Aunt" },
        { es: "Primo / Prima", en: "Cousin (masc. / fem.)" },
        { es: "Sobrino / Sobrina", en: "Nephew / Niece" },
        { es: "Esposo / Esposa", en: "Husband / Wife" },
        { es: "Familia", en: "Family" },
        { es: "Perro", en: "Dog" },
        { es: "Gato", en: "Cat" },
        { es: "Mascota", en: "Pet" },
        { es: "Arquitecto / Arquitecta", en: "Architect" },
        { es: "Fotógrafo / Fotógrafa", en: "Photographer" },
        { es: "Estudiante", en: "Student" },
        { es: "Profesor / Profesora", en: "Teacher / Professor" },
        { es: "Doctor / Doctora", en: "Doctor" },
        { es: "Enfermero / Enfermera", en: "Nurse" },
        { es: "Ingeniero / Ingeniera", en: "Engineer" },
        { es: "Abogado / Abogada", en: "Lawyer" },
        { es: "Cocinero / Cocinera", en: "Cook / Chef" },
        { es: "Policía", en: "Police officer" },
        { es: "Bombero / Bombera", en: "Firefighter" },
        { es: "Artista", en: "Artist" }
      ],
      dialogue: {
        title: "Diálogo de práctica: Hablando de familia y mascotas",
        lines: [
          { speaker: "A", es: "¿Tienes hermanos?", en: "Do you have siblings?" },
          { speaker: "B", es: "Sí, tengo un hermano mayor y una hermana menor. ¿Y tú?", en: "Yes, I have an older brother and a younger sister. And you?" },
          { speaker: "A", es: "Tengo dos hermanas. Las dos son mayores que yo.", en: "I have two sisters. Both of them are older than me." },
          { speaker: "B", es: "¡Qué bien! ¿En qué trabajan tus padres?", en: "How nice! What do your parents do for work?" },
          { speaker: "A", es: "Mi papá es ingeniero y mi mamá es profesora. ¿Y los tuyos?", en: "My dad is an engineer and my mom is a teacher. And yours?" },
          { speaker: "B", es: "Mi papá es doctor y mi mamá es abogada.", en: "My dad is a doctor and my mom is a lawyer." },
          { speaker: "A", es: "¿Tienes mascotas?", en: "Do you have pets?" },
          { speaker: "B", es: "¡Sí! Tengo un perro. Se llama Luna. Es muy juguetona.", en: "Yes! I have a dog. Her name is Luna. She is very playful." },
          { speaker: "A", es: "¡Qué bonito! Yo tengo un gato que se llama Milo. Es muy tranquilo.", en: "How lovely! I have a cat named Milo. He is very calm." },
          { speaker: "B", es: "Me encantan los gatos. ¿De qué color es Milo?", en: "I love cats. What color is Milo?" },
          { speaker: "A", es: "Es gris con blanco. Es muy bonito.", en: "He is gray with white. He is very pretty." },
          { speaker: "B", es: "Luna es café con negro. Tiene tres años.", en: "Luna is brown with black. She is three years old." }
        ]
      },
      activities: [
        "Family Tree Presentation: Each mentee draws or describes their family tree and presents it in Spanish. For each family member, say their name, relation, age (if known), and occupation. The group asks questions like 'Cuántos años tiene tu mama?' or 'Dónde vive tu abuelo?'",
        "Occupation Guessing Game: The mentor describes what a person does (e.g., 'Esta persona trabaja en un hospital. Ayuda a las personas enfermas. Usa un estetoscopio.') and the mentee guesses the occupation in Spanish (Doctor). Go through at least 8 occupations.",
        "Pet Show and Tell: Each mentee describes a real pet or an imaginary ideal pet in Spanish. Include: type of animal, name, color, size, age, and personality. If they do not have a pet, describe the pet they would want."
      ],
      mentorNotes: "Family is a very personal topic and students usually enjoy talking about it. Be sensitive that family situations vary - not everyone has both parents, siblings, etc. Use inclusive language like 'Quiénes están en tu familia?' instead of assuming a traditional family structure. For occupations, focus on the ones relevant to each mentee's family. Do not try to teach all occupations - just the ones they need.",
      mentorNotesEs: "La familia es un tema muy personal y a los estudiantes generalmente les gusta hablar de ello. Sé sensible a que las situaciones familiares varían - no todos tienen ambos padres, hermanos, etc. Usa lenguaje inclusivo como '¿Quiénes están en tu familia?' en vez de asumir una estructura familiar tradicional. Para ocupaciones, enfócate en las que son relevantes para la familia de cada mentee. No intentes enseñar todas las ocupaciones - solo las que necesitan.",
      camilaNotes: "Camila, family vocabulary is very similar to what you use every day, so this should feel natural. When talking about occupations, remember: 'architect' = arquitecto, 'photographer' = fotógrafo, 'nurse' = enfermero/enfermera, 'lawyer' = abogado. If a mentee asks about a job you do not know in English, you can say 'I do not know that word in English, let me check' or describe what the person does. For pets, you can use gestures and sounds - bark like a dog for 'perro', meow for 'gato'. It makes the lesson fun!",
      camilaNotesEs: "Camila, el vocabulario familiar es muy similar a lo que usas todos los días, así que debería sentirse natural. Cuando hables de ocupaciones, recuerda: 'architect' = arquitecto, 'photographer' = fotógrafo, 'nurse' = enfermero/enfermera, 'lawyer' = abogado. Si un mentee pregunta por un trabajo que no sabes en inglés, puedes decir 'I do not know that word in English, let me check' o describir lo que la persona hace. Para mascotas, puedes usar gestos y sonidos - ladra como un perro para 'perro', maúlla para 'gato'. ¡Hace la lección divertida!",
      competencies: [
        "Can name at least 8 family members in Spanish",
        "Can describe their own family in 3-5 sentences",
        "Can ask and answer questions about family members",
        "Can use 'tener' correctly to talk about siblings and pets",
        "Can identify at least 8 common occupations in Spanish",
        "Can describe a pet or desired pet with basic adjectives",
        "Can distinguish masculine and feminine forms of occupation words"
      ],
      competenciesEs: [
        "Puede nombrar al menos 8 miembros de la familia en español",
        "Puede describir su propia familia en 3-5 oraciones",
        "Puede hacer y responder preguntas sobre miembros de la familia",
        "Puede usar 'tener' correctamente para hablar de hermanos y mascotas",
        "Puede identificar al menos 8 ocupaciones comunes en español",
        "Puede describir una mascota o mascota deseada con adjetivos básicos",
        "Puede distinguir formas masculinas y femeninas de palabras de ocupación"
      ]
    },

    // =========================================================================
    // WEEK 5 - Cálculo / Calculation
    // =========================================================================
    {
      number: 5,
      topic: "Cálculo / Calculation",
      icon: "🔢",
      description: "Números 0-1000, conteo, precios, cambio de moneda",
      descriptionEn: "Numbers 0-1000, counting, prices, currency exchange",
      sessionPlan: {
        warmup: {
          duration: "5-10 min",
          activity: "Quick family review: each mentee says two sentences about their family from last week. Then the mentor holds up fingers and the mentee says the number in Spanish. Start with 1-10 to get warmed up.",
          activityEs: "Repaso rápido de familia: cada mentee dice dos oraciones sobre su familia de la semana pasada. Luego el mentor levanta dedos y el mentee dice el número en español. Empieza con 1-10 para calentar.",
          mentorTip: "Numbers are one of the most practical skills. People need them for shopping, telling time, addresses, phone numbers. Make this session very interactive - lots of practice, not just listening. Write numbers in the chat and have mentees say them aloud.",
          mentorTipEs: "Los números son una de las habilidades más prácticas. La gente los necesita para comprar, decir la hora, direcciones, números de teléfono. Haz esta sesión muy interactiva - mucha práctica, no solo escuchar. Escribe números en el chat y que los mentees los digan en voz alta."
        },
        topicIntro: {
          duration: "5 min",
          content: "Introduce numbers in groups: (1) 0-15: cero, uno, dos, tres, cuatro, cinco, seis, siete, ocho, nueve, diez, once, doce, trece, catorce, quince. These must be memorized individually. (2) 16-19: follow the pattern dieci + number (dieciséis, diecisiete, dieciocho, diecinueve). (3) 20-29: veinti + number (veintiuno, veintidós, veintitrés...). (4) 30-99: treinta, cuarenta, cincuenta, sesenta, setenta, ochenta, noventa. Combinations use 'y': treinta y uno, cuarenta y cinco. (5) 100-1000: cien (100), doscientos, trescientos, cuatrocientos, quinientos, seiscientos, setecientos, ochocientos, novecientos, mil (1000).",
          contentEs: "Introduce los números en grupos: (1) 0-15: cero, uno, dos, tres, cuatro, cinco, seis, siete, ocho, nueve, diez, once, doce, trece, catorce, quince. Estos deben memorizarse individualmente. (2) 16-19: siguen el patrón dieci + número (dieciséis, diecisiete, dieciocho, diecinueve). (3) 20-29: veinti + número (veintiuno, veintidós, veintitrés...). (4) 30-99: treinta, cuarenta, cincuenta, sesenta, setenta, ochenta, noventa. Las combinaciones usan 'y': treinta y uno, cuarenta y cinco. (5) 100-1000: cien (100), doscientos, trescientos, cuatrocientos, quinientos, seiscientos, setecientos, ochocientos, novecientos, mil (1000)."
        },
        dialogue: {
          duration: "5 min",
          content: "Practice the shopping dialogue. One person is the customer, the other is the shopkeeper. Focus on the phrases for asking prices and paying: 'Cuánto cuesta?', 'Cuesta... pesos/dólares', 'Aquí tiene'. Practice numbers within the dialogue context.",
          contentEs: "Practiquen el diálogo de compras. Una persona es el cliente, la otra es el vendedor. Enfóquense en las frases para preguntar precios y pagar: '¿Cuánto cuesta?', 'Cuesta... pesos/dólares', 'Aquí tiene'. Practiquen números dentro del contexto del diálogo."
        },
        mainConversation: {
          duration: "20-25 min",
          content: "Practice numbers extensively: (1) Counting: count together from 1-30, then by tens to 100, then by hundreds to 1000. (2) Random numbers: mentor writes a number in the chat and the mentee says it in Spanish. Start easy (23, 45) and increase difficulty (156, 489, 732). (3) Prices and shopping: introduce 'Cuánto cuesta?' (How much does it cost?) and 'Cuesta X pesos/dólares'. Practice with real-world items: a coffee costs 50 pesos, a book costs 250 pesos, a phone costs 8000 pesos. (4) Currency: briefly discuss different currencies - peso (México, Colombia, Argentina), colón (Costa Rica), euro, dólar. Practice saying prices in different currencies. (5) Basic math in Spanish: más (plus), menos (minus), por (times), entre/dividido entre (divided by), igual (equals). Practice: 'Cinco más tres es igual a ocho.'",
          contentEs: "Practiquen números extensivamente: (1) Contar: cuenten juntos del 1-30, luego de diez en diez hasta 100, luego de cien en cien hasta 1000. (2) Números aleatorios: el mentor escribe un número en el chat y el mentee lo dice en español. Empieza fácil (23, 45) y aumenta la dificultad (156, 489, 732). (3) Precios y compras: introduce '¿Cuánto cuesta?' y 'Cuesta X pesos/dólares'. Práctica con artículos del mundo real: un café cuesta 50 pesos, un libro cuesta 250 pesos, un teléfono cuesta 8000 pesos. (4) Moneda: hablen brevemente de diferentes monedas - peso (México, Colombia, Argentina), colón (Costa Rica), euro, dólar. Practiquen diciendo precios en diferentes monedas. (5) Matemáticas básicas en español: más (plus), menos (minus), por (times), entre/dividido entre (divided by), igual (equals). Practiquen: 'Cinco más tres es igual a ocho.'"
        },
        activity: {
          duration: "10-15 min",
          content: "Shopping Roleplay: Set up a pretend store. The mentor is the shopkeeper with a 'menú' of items and prices (written in chat). The mentee must ask for items, ask the price, and calculate the total. Include at least 5 transactions. Then, Number Bingo: mentor calls out numbers in Spanish and mentees mark them on a 3x3 grid they drew with random numbers. First to get three in a row wins.",
          contentEs: "Juego de Roles de Compras: Prepara una tienda ficticia. El mentor es el vendedor con un 'menú' de artículos y precios (escrito en el chat). El mentee debe pedir artículos, preguntar el precio, y calcular el total. Incluye al menos 5 transacciones. Luego, Bingo de Números: el mentor dice números en español y los mentees los marcan en una cuadrícula de 3x3 que dibujaron con números aleatorios. El primero en obtener tres en fila gana."
        },
        wrapup: {
          duration: "5 min",
          content: "Speed round: mentor says 10 random numbers and the mentee must say each one in Spanish as quickly as possible. Then each mentee says how much something costs using a number over 100. Preview next week: things around us (home and classroom). Optional homework: practice counting to 100 in Spanish before bed every night this week.",
          contentEs: "Ronda rápida: el mentor dice 10 números aleatorios y el mentee debe decir cada uno en español lo más rápido posible. Luego cada mentee dice cuánto cuesta algo usando un número mayor a 100. Anticipa la próxima semana: cosas a nuestro alrededor (hogar y salón). Tarea opcional: practicar contar hasta 100 en español antes de dormir cada noche esta semana."
        }
      },
      vocabulary: [
        { es: "Cero", en: "Zero" },
        { es: "Uno, dos, tres, cuatro, cinco", en: "One, two, three, four, five" },
        { es: "Seis, siete, ocho, nueve, diez", en: "Six, seven, eight, nine, ten" },
        { es: "Once, doce, trece, catorce, quince", en: "Eleven, twelve, thirteen, fourteen, fifteen" },
        { es: "Dieciséis, diecisiete, dieciocho, diecinueve", en: "Sixteen, seventeen, eighteen, nineteen" },
        { es: "Veinte", en: "Twenty" },
        { es: "Treinta", en: "Thirty" },
        { es: "Cuarenta", en: "Forty" },
        { es: "Cincuenta", en: "Fifty" },
        { es: "Sesenta", en: "Sixty" },
        { es: "Setenta", en: "Seventy" },
        { es: "Ochenta", en: "Eighty" },
        { es: "Noventa", en: "Ninety" },
        { es: "Cien / Ciento", en: "One hundred" },
        { es: "Doscientos", en: "Two hundred" },
        { es: "Quinientos", en: "Five hundred" },
        { es: "Mil", en: "One thousand" },
        { es: "¿Cuánto cuesta?", en: "How much does it cost?" },
        { es: "Cuesta...", en: "It costs..." },
        { es: "Peso", en: "Peso (currency)" },
        { es: "Dólar", en: "Dollar" },
        { es: "Colón", en: "Colón (Costa Rica currency)" },
        { es: "Más", en: "Plus / More" },
        { es: "Menos", en: "Minus / Less" },
        { es: "Igual", en: "Equals" },
        { es: "Barato", en: "Cheap" },
        { es: "Caro", en: "Expensive" },
        { es: "Dinero", en: "Money" },
        { es: "Cambio", en: "Change (money)" }
      ],
      dialogue: {
        title: "Diálogo de práctica: En la tienda",
        lines: [
          { speaker: "A", es: "¡Buenos días! ¿Qué desea?", en: "Good morning! What would you like?" },
          { speaker: "B", es: "¡Buenos días! ¿Cuánto cuesta esta camiseta?", en: "Good morning! How much does this t-shirt cost?" },
          { speaker: "A", es: "La camiseta cuesta doscientos cincuenta pesos.", en: "The t-shirt costs two hundred and fifty pesos." },
          { speaker: "B", es: "¿Y este libro, cuánto cuesta?", en: "And this book, how much does it cost?" },
          { speaker: "A", es: "El libro cuesta ciento ochenta pesos.", en: "The book costs one hundred and eighty pesos." },
          { speaker: "B", es: "Quiero la camiseta y el libro, por favor. ¿Cuánto es en total?", en: "I want the t-shirt and the book, please. How much is the total?" },
          { speaker: "A", es: "Son cuatrocientos treinta pesos en total.", en: "That is four hundred and thirty pesos total." },
          { speaker: "B", es: "Aquí tiene quinientos pesos.", en: "Here is five hundred pesos." },
          { speaker: "A", es: "Su cambio es setenta pesos. ¡Muchas gracias!", en: "Your change is seventy pesos. Thank you very much!" },
          { speaker: "B", es: "¡Gracias a usted! ¡Hasta luego!", en: "Thank you! See you later!" },
          { speaker: "A", es: "¡Hasta luego! ¡Que te vaya bien!", en: "See you later! Hope it goes well for you!" }
        ]
      },
      activities: [
        "Shopping Roleplay: Mentor creates a store menú with 8-10 items and prices (e.g., Café - 45 pesos, Libro - 180 pesos, Camiseta - 250 pesos, Zapatos - 650 pesos). Mentee must ask prices, order items, calculate totals, and handle change. Do at least 3 rounds with different items.",
        "Number Bingo: Each mentee creates a 3x3 grid with 9 random numbers between 1 and 100. Mentor calls numbers in Spanish and mentees mark them. First to complete a row, column, or diagonal wins. Play 2-3 rounds.",
        "Math Challenge: Mentor gives simple math problems in Spanish (e.g., 'Cuánto es quince más veintiuno?') and the mentee must answer in Spanish. Start with addition, then subtraction. Include 10-12 problems of increasing difficulty."
      ],
      mentorNotes: "Numbers require a lot of repetition. Do not expect mentees to master all numbers 0-1000 in one session. Focus on 0-100 for confident use, and just exposure to 100-1000. The shopping roleplay is the best activity because it gives numbers a real-world context. Common mistakes: confusing 'sesenta' (60) with 'setenta' (70), and 'quinientos' (500) is irregular (not 'cincocientos'). Repeat these tricky ones extra.",
      mentorNotesEs: "Los números requieren mucha repetición. No esperes que los mentees dominen todos los números del 0-1000 en una sesión. Enfócate en 0-100 para uso seguro, y solo exposición para 100-1000. El juego de roles de compras es la mejor actividad porque le da a los números un contexto del mundo real. Errores comunes: confundir 'sesenta' (60) con 'setenta' (70), y 'quinientos' (500) es irregular (no 'cincocientos'). Repite estos números difíciles más veces.",
      camilaNotes: "Camila, numbers are easy to teach because you can use your fingers, write in the chat, and do math together. A good trick: count together out loud. Start slow: uno, dos, tres... and speed up as they get comfortable. For the shopping roleplay, you can pretend to be a shopkeeper in Costa Rica and use colones (the Costa Rican currency). You can say: 'In Costa Rica, we use colones. One dollar is about 500 colones.' This makes it cultural and fun. If you need to explain 'change' in English, it is the money you get back when you pay more than the price.",
      camilaNotesEs: "Camila, los números son fáciles de enseñar porque puedes usar tus dedos, escribir en el chat, y hacer matemáticas juntos. Un buen truco: cuenten juntos en voz alta. Empiecen lento: uno, dos, tres... y aceleren a medida que se sientan cómodos. Para el juego de roles de compras, puedes fingir ser una vendedora en Costa Rica y usar colones (la moneda costarricense). Puedes decir: 'In Costa Rica, we use colones. One dollar is about 500 colones.' Esto lo hace cultural y divertido. Si necesitas explicar 'change' en inglés, es el dinero que te devuelven cuando pagas más que el precio.",
      competencies: [
        "Can count from 0 to 30 confidently in Spanish",
        "Can say any number from 0 to 100 in Spanish",
        "Can attempt numbers from 100 to 1000 in Spanish",
        "Can ask how much something costs using 'Cuánto cuesta?'",
        "Can state prices in pesos, dollars, or colones",
        "Can do basic addition and subtraction in Spanish",
        "Can handle a simple shopping transaction in Spanish",
        "Can calculate and state a total and give change"
      ],
      competenciesEs: [
        "Puede contar del 0 al 30 con confianza en español",
        "Puede decir cualquier número del 0 al 100 en español",
        "Puede intentar números del 100 al 1000 en español",
        "Puede preguntar cuánto cuesta algo usando 'Cuánto cuesta?'",
        "Puede decir precios en pesos, dólares o colones",
        "Puede hacer sumas y restas básicas en español",
        "Puede manejar una transacción simple de compras en español",
        "Puede calcular y decir un total y dar cambio"
      ]
    },

    // =========================================================================
    // WEEK 6 - Cosas A Nuestro Alrededor / Things Around Us
    // =========================================================================
    {
      number: 6,
      topic: "Cosas A Nuestro Alrededor / Things Around Us",
      icon: "🏠",
      description: "Vocabulario del hogar, salón de clases, objetos cotidianos, preposiciones de lugar",
      descriptionEn: "Home vocabulary, classroom items, everyday objects, prepositions of place",
      sessionPlan: {
        warmup: {
          duration: "5-10 min",
          activity: "Quick number review: mentor says 5 prices and the mentee must say if each item is 'barato' (cheap) or 'caro' (expensive). Then, the mentor asks each mentee to look around their room and name anything they already know in Spanish.",
          activityEs: "Repaso rápido de números: el mentor dice 5 precios y el mentee debe decir si cada artículo es 'barato' o 'caro'. Luego, el mentor pide a cada mentee que mire alrededor de su cuarto y nombre cualquier cosa que ya sepa en español.",
          mentorTip: "This is a very visual week. Use the camera! Point to objects around you and name them. Ask mentees to show objects on their camera too. Physical interaction with objects helps memory. If on a video call, screen share pictures of rooms and point to items.",
          mentorTipEs: "Esta es una semana muy visual. ¡Usa la cámara! Apunta a objetos a tu alrededor y nómbralos. Pide a los mentees que muestren objetos en su cámara también. La interacción física con objetos ayuda a la memoria. Si están en videollamada, comparte pantalla con fotos de cuartos y apunta a los artículos."
        },
        topicIntro: {
          duration: "5 min",
          content: "Divide vocabulary into two categories: (1) Home/bedroom items: cama, almohada, cobija/manta, sofá, mesa, silla, lámpara, espejo, cortina, alfombra, closet/armario, televisión, refrigerador, estufa, lavabo. (2) Classroom/school items: cuaderno, libro, lápiz, pluma/bolígrafo, borrador, pizarra/pizarrón, escritorio, mochila, regla, tijeras, pegamento, computadora. Introduce prepositions of place: en (in/on), sobre (on top of), debajo de (under), al lado de (next to), enfrente de (in front of), detrás de (behind).",
          contentEs: "Divide el vocabulario en dos categorías: (1) Artículos del hogar/dormitorio: cama, almohada, cobija/manta, sofá, mesa, silla, lámpara, espejo, cortina, alfombra, closet/armario, televisión, refrigerador, estufa, lavabo. (2) Artículos del salón/escuela: cuaderno, libro, lápiz, pluma/bolígrafo, borrador, pizarra/pizarrón, escritorio, mochila, regla, tijeras, pegamento, computadora. Introduce preposiciones de lugar: en (in/on), sobre (on top of), debajo de (under), al lado de (next to), enfrente de (in front of), detrás de (behind)."
        },
        dialogue: {
          duration: "5 min",
          content: "Practice the household dialogue. Focus on using 'hay' (there is/there are) and prepositions. Example exchanges: 'Hay una lámpara en la mesa' (There is a lamp on the table), 'El libro está debajo de la cama' (The book is under the bed).",
          contentEs: "Practiquen el diálogo del hogar. Enfóquense en usar 'hay' (there is/there are) y preposiciones. Ejemplos de intercambios: 'Hay una lámpara en la mesa', 'El libro está debajo de la cama'."
        },
        mainConversation: {
          duration: "20-25 min",
          content: "Interactive room tour: (1) Mentor gives a virtual tour of their room, naming everything in Spanish and using prepositions to describe where things are. 'Esta es mi cama. Sobre la cama hay dos almohadas. Al lado de la cama hay una mesa pequeña. En la mesa hay una lámpara.' (2) Each mentee then gives a tour of their own space, attempting to name items in Spanish. The mentor helps with unknown words. (3) Practice 'Dónde está...?' questions: 'Dónde está el libro?' 'El libro está sobre el escritorio.' (4) Introduce colors with objects: 'La almohada es blanca', 'El sofá es café', 'La mochila es azul'. Colors: rojo, azul, verde, amarillo, naranja, morado, rosa, blanco, negro, café/marrón, gris.",
          contentEs: "Tour interactivo del cuarto: (1) El mentor da un tour virtual de su cuarto, nombrando todo en español y usando preposiciones para describir dónde están las cosas. 'Esta es mi cama. Sobre la cama hay dos almohadas. Al lado de la cama hay una mesa pequeña. En la mesa hay una lámpara.' (2) Cada mentee luego da un tour de su propio espacio, intentando nombrar artículos en español. El mentor ayuda con palabras desconocidas. (3) Practicar preguntas '¿Dónde está...?': '¿Dónde está el libro?' 'El libro está sobre el escritorio.' (4) Introducir colores con objetos: 'La almohada es blanca', 'El sofá es café', 'La mochila es azul'. Colores: rojo, azul, verde, amarillo, naranja, morado, rosa, blanco, negro, café/marrón, gris."
        },
        activity: {
          duration: "10-15 min",
          content: "I Spy Game (Veo Veo): Play the classic 'I spy' game in Spanish. 'Veo veo algo de color azul en tu cuarto. ¿Qué es?' The mentee must guess the object. Then reverse roles. Also play a preposition challenge: mentor says 'Pon tu lápiz debajo del libro' (Put your pencil under the book) and the mentee follows the instruction physically, then says what they did: 'El lápiz está debajo del libro.'",
          contentEs: "Juego Veo Veo: Jueguen el clásico juego 'Veo Veo' en español. 'Veo veo algo de color azul en tu cuarto. ¿Qué es?' El mentee debe adivinar el objeto. Luego cambien roles. También jueguen un desafío de preposiciones: el mentor dice 'Pon tu lápiz debajo del libro' y el mentee sigue la instrucción físicamente, luego dice lo que hizo: 'El lápiz está debajo del libro.'"
        },
        wrapup: {
          duration: "5 min",
          content: "Each mentee names 5 objects in their room in Spanish and describes where one of them is using a preposition. Preview next week: food and drinks. Optional homework: label 5 objects in your home with sticky notes in Spanish.",
          contentEs: "Cada mentee nombra 5 objetos en su cuarto en español y describe dónde está uno de ellos usando una preposición. Anticipa la próxima semana: comida y bebidas. Tarea opcional: etiqueta 5 objetos en tu hogar con notas adhesivas en español."
        }
      },
      vocabulary: [
        { es: "Cama", en: "Bed" },
        { es: "Almohada", en: "Pillow" },
        { es: "Cobija / Manta", en: "Blanket" },
        { es: "Sofá", en: "Sofa / Couch" },
        { es: "Mesa", en: "Table" },
        { es: "Silla", en: "Chair" },
        { es: "Lámpara", en: "Lamp" },
        { es: "Espejo", en: "Mirror" },
        { es: "Cortina", en: "Curtain" },
        { es: "Alfombra", en: "Rug / Carpet" },
        { es: "Armario / Closet", en: "Closet / Wardrobe" },
        { es: "Televisión", en: "Television" },
        { es: "Refrigerador", en: "Refrigerator" },
        { es: "Estufa", en: "Stove" },
        { es: "Cuaderno", en: "Notebook" },
        { es: "Lápiz", en: "Pencil" },
        { es: "Pluma / Bolígrafo", en: "Pen" },
        { es: "Borrador", en: "Eraser" },
        { es: "Pizarra / Pizarron", en: "Whiteboard / Blackboard" },
        { es: "Escritorio", en: "Desk" },
        { es: "Mochila", en: "Backpack" },
        { es: "Computadora", en: "Computer" },
        { es: "Sobre / Encima de", en: "On top of" },
        { es: "Debajo de", en: "Under / Below" },
        { es: "Al lado de", en: "Next to" },
        { es: "Enfrente de", en: "In front of" },
        { es: "Detrás de", en: "Behind" }
      ],
      dialogue: {
        title: "Diálogo de práctica: En la casa",
        lines: [
          { speaker: "A", es: "¡Me gusta tu cuarto! Es muy bonito.", en: "I like your room! It is very pretty." },
          { speaker: "B", es: "¡Gracias! Es pequeño pero cómodo.", en: "Thank you! It is small but comfortable." },
          { speaker: "A", es: "Tienes muchos libros. ¿Dónde los pones?", en: "You have a lot of books. Where do you put them?" },
          { speaker: "B", es: "Los pongo en el escritorio y algunos están en la mochila.", en: "I put them on the desk and some are in the backpack." },
          { speaker: "A", es: "Y esa almohada grande, ¿de qué color es?", en: "And that big pillow, what color is it?" },
          { speaker: "B", es: "Es azul con blanco. Es mi favorita.", en: "It is blue with white. It is my favorite." },
          { speaker: "A", es: "¿Qué hay debajo de la cama?", en: "What is under the bed?" },
          { speaker: "B", es: "Debajo de la cama hay una caja con mis zapatos.", en: "Under the bed there is a box with my shoes." },
          { speaker: "A", es: "¿Y qué hay al lado de la ventana?", en: "And what is next to the window?" },
          { speaker: "B", es: "Al lado de la ventana hay una lámpara y una planta.", en: "Next to the window there is a lamp and a plant." },
          { speaker: "A", es: "¡Qué bonita planta! ¿Cómo se llama?", en: "What a beautiful plant! What is it called?" },
          { speaker: "B", es: "No sé su nombre, pero me la regaló mi mamá.", en: "I do not know its name, but my mom gave it to me." }
        ]
      },
      activities: [
        "Veo Veo (I Spy): Play 'I spy' in Spanish using colors and locations. 'Veo veo algo de color rojo sobre tu escritorio.' Mentee guesses: 'Es el libro?' Do at least 8 rounds, alternating who gives clues. Include both home and school objects.",
        "Room Tour Challenge: Each mentee gives a 1-minute tour of their space in Spanish, naming as many objects as possible and describing where they are using prepositions. Count how many objects they can name. Try to beat the count in a second round.",
        "Preposition Simon Says: Mentor gives instructions using prepositions - 'Pon tu lápiz sobre el libro', 'Pon tu mochila debajo de la mesa', 'Pon tu mano enfrente de la computadora.' Mentee follows the physical instructions and then describes what they did in Spanish."
      ],
      mentorNotes: "This is a great week for visual and kinesthetic learners. Use the camera as much as possible. Point to real objects. If a mentee does not have a particular item, use images or drawings. The preposition practice (debajo de, al lado de, enfrente de) is very important for building longer sentences. Common mistake: forgetting the 'de' after prepositions - it should be 'debajo de la mesa', not 'debajo la mesa'. Also introduce 'hay' (there is/there are) - it is one of the most useful words in Spanish.",
      mentorNotesEs: "Esta es una gran semana para aprendices visuales y cinestésicos. Usa la cámara lo más posible. Apunta a objetos reales. Si un mentee no tiene un artículo en particular, usa imágenes o dibujos. La práctica de preposiciones (debajo de, al lado de, enfrente de) es muy importante para construir oraciones más largas. Error común: olvidar el 'de' después de preposiciones - debe ser 'debajo de la mesa', no 'debajo la mesa'. También introduce 'hay' (there is/there are) - es una de las palabras más útiles en español.",
      camilaNotes: "Camila, this week is very visual and hands-on, which is great for you! You can point to things around your room and name them. If you are not sure of an English translation, you can describe the object: 'almohada - it is the soft thing on the bed for your head' (pillow). For prepositions, use your hands to show the position: hand on top of something for 'sobre', hand under for 'debajo de', hand next to for 'al lado de'. The game Veo Veo is called 'I Spy' in English.",
      camilaNotesEs: "¡Camila, esta semana es muy visual y práctica, lo cual es genial para ti! Puedes apuntar a cosas alrededor de tu cuarto y nombrarlas. Si no estás segura de una traducción al inglés, puedes describir el objeto: 'almohada - it is the soft thing on the bed for your head' (pillow). Para preposiciones, usa tus manos para mostrar la posición: mano encima de algo para 'sobre', mano abajo para 'debajo de', mano al lado para 'al lado de'. El juego Veo Veo se llama 'I Spy' en inglés.",
      competencies: [
        "Can name at least 10 household items in Spanish",
        "Can name at least 6 classroom/school items in Spanish",
        "Can use 'hay' to describe what exists in a space",
        "Can use at least 4 prepositions of place correctly",
        "Can give a basic room tour naming objects and their locations",
        "Can ask and answer 'Dónde está...?' questions",
        "Can associate at least 6 basic colors with objects"
      ],
      competenciesEs: [
        "Puede nombrar al menos 10 artículos del hogar en español",
        "Puede nombrar al menos 6 artículos del salón/escuela en español",
        "Puede usar 'hay' para describir lo que existe en un espacio",
        "Puede usar al menos 4 preposiciones de lugar correctamente",
        "Puede dar un tour básico del cuarto nombrando objetos y sus ubicaciones",
        "Puede hacer y responder preguntas 'Dónde está...?'",
        "Puede asociar al menos 6 colores básicos con objetos"
      ]
    },

    // =========================================================================
    // WEEK 7 - Comida y Bebida / Food & Beverage
    // =========================================================================
    {
      number: 7,
      topic: "Comida y Bebida / Food & Beverage",
      icon: "🍽️",
      description: "Vocabulario de comida, bebidas, pedir en un restaurante, gustos y preferencias",
      descriptionEn: "Food vocabulary, drinks, ordering at a restaurant, likes and preferences",
      sessionPlan: {
        warmup: {
          duration: "5-10 min",
          activity: "Each mentee describes one object in their room in Spanish (review Week 6). Then the mentor asks 'Qué desayunaste hoy?' (What did you eat for breakfast today?) and helps mentees understand/answer, introducing the food topic naturally.",
          activityEs: "Cada mentee describe un objeto en su cuarto en español (repaso Semana 6). Luego el mentor pregunta '¿Qué desayunaste hoy?' y ayuda a los mentees a entender/responder, introduciendo el tema de comida de forma natural.",
          mentorTip: "Food is a very engaging topic! Most students love talking about food from their countries. Use this to your advantage - ask about their favorite foods and teach them to say those specific foods in Spanish. Share about food from México or Costa Rica to make it cultural.",
          mentorTipEs: "¡La comida es un tema muy atractivo! A la mayoría de los estudiantes les encanta hablar de comida de sus países. Usa esto a tu favor - pregunta sobre sus comidas favoritas y enséñales a decir esas comidas específicas en español. Comparte sobre comida de México o Costa Rica para hacerlo cultural."
        },
        topicIntro: {
          duration: "5 min",
          content: "Organize food vocabulary by categories: (1) Fruits: manzana, naranja, plátano/banana, fresa, uva, piña, mango, sandía, limón. (2) Vegetables: tomate, lechuga, cebolla, zanahoria, papa/patata, maíz, chile/pimiento. (3) Proteins: pollo, carne/res, cerdo, pescado, huevo, frijoles. (4) Grains/starches: arroz, pan, tortilla, pasta, cereal. (5) Drinks: agua, jugo, leche, café, te, refresco/soda, cerveza, vino. (6) Meals: desayuno (breakfast), almuerzo/comida (lunch), cena (dinner). Introduce 'Me gusta...' (I like) and 'No me gusta...' (I do not like) for expressing food preferences.",
          contentEs: "Organiza el vocabulario de comida por categorías: (1) Frutas: manzana, naranja, plátano/banana, fresa, uva, piña, mango, sandía, limón. (2) Verduras: tomate, lechuga, cebolla, zanahoria, papa/patata, maíz, chile/pimiento. (3) Proteínas: pollo, carne/res, cerdo, pescado, huevo, frijoles. (4) Granos/almidones: arroz, pan, tortilla, pasta, cereal. (5) Bebidas: agua, jugo, leche, café, te, refresco/soda, cerveza, vino. (6) Comidas: desayuno, almuerzo/comida, cena. Introduce 'Me gusta...' y 'No me gusta...' para expresar preferencias de comida."
        },
        dialogue: {
          duration: "5 min",
          content: "Practice the restaurant dialogue. Focus on key restaurant phrases: 'Mesero!' (Waiter!), 'La carta/el menú, por favor' (The menú, please), '¿Qué me recomienda?' (What do you recommend?), 'Para mí...' (For me...), 'La cuenta, por favor' (The check, please).",
          contentEs: "Practiquen el diálogo del restaurante. Enfóquense en frases clave del restaurante: '¡Mesero!', 'La carta/el menú, por favor', '¿Qué me recomienda?', 'Para mí...', 'La cuenta, por favor'."
        },
        mainConversation: {
          duration: "20-25 min",
          content: "Three main activities: (1) Food vocabulary deep dive: go through each category, showing pictures if possible. For each food, practice pronunciation and ask '¿Te gusta [food]?' - the mentee answers 'Sí, me gusta [food]' or 'No, no me gusta [food].' Introduce 'Me encanta' (I love it) for strong preferences. (2) Cultural food discussion: share typical foods from your country. Diego can talk about tacos, tamales, mole, pozole, enchiladas, chilaquiles. Camila can talk about gallo pinto, casado, arroz con pollo, empanadas. Ask mentees about food from Nigeria (Obioma), Germany (Ricarda), France (Juliette), and Turkey (Ahmet). (3) Restaurant ordering practice: practice the full sequence - arriving at restaurant, asking for a table, reading the menú, ordering food and drinks, asking for the check. Key phrases: 'Una mesa para dos, por favor', 'Me puede traer...', 'Quiero...', 'Para tomar...', 'De postre...'",
          contentEs: "Tres actividades principales: (1) Profundización en vocabulario de comida: repasa cada categoría, mostrando fotos si es posible. Para cada comida, practica pronunciación y pregunta '¿Te gusta [comida]?' - el mentee responde 'Sí, me gusta [comida]' o 'No, no me gusta [comida].' Introduce 'Me encanta' para preferencias fuertes. (2) Discusión cultural de comida: comparte comidas típicas de tu país. Diego puede hablar de tacos, tamales, mole, pozole, enchiladas, chilaquiles. Camila puede hablar de gallo pinto, casado, arroz con pollo, empanadas. Pregunta a los mentees sobre comida de Nigeria (Obioma), Alemania (Ricarda), Francia (Juliette), y Turquía (Ahmet). (3) Práctica de pedir en restaurante: practica la secuencia completa - llegar al restaurante, pedir mesa, leer el menú, pedir comida y bebidas, pedir la cuenta."
        },
        activity: {
          duration: "10-15 min",
          content: "Restaurant Roleplay: Create a full restaurant scenario. Mentor is the waiter with a menú of 10-12 items with prices (from Week 5 numbers practice). Mentee arrives, gets a table, orders food and a drink, asks the price, pays, and leaves. Do it twice so each person can practice. Then play 'Food Preferences Quiz': mentor asks rapid-fire questions like '¿Pizza o tacos?' '¿Café o té?' and the mentee must answer in a full sentence: 'Me gusta más la pizza' or 'Prefiero el té.'",
          contentEs: "Juego de Roles del Restaurante: Crea un escenario completo de restaurante. El mentor es el mesero con un menú de 10-12 artículos con precios (práctica de números de la Semana 5). El mentee llega, obtiene una mesa, pide comida y una bebida, pregunta el precio, paga, y se va. Háganlo dos veces para que cada persona pueda practicar. Luego jueguen 'Quiz de Preferencias de Comida': el mentor hace preguntas rápidas como '¿Pizza o tacos?' '¿Café o té?' y el mentee debe responder en oración completa: 'Me gusta más la pizza' o 'Prefiero el té.'"
        },
        wrapup: {
          duration: "5 min",
          content: "Each mentee orders a complete meal in Spanish (appetizer/main course/drink/dessert). Give compliments on progress. Preview next week: hobbies and activities. Optional homework: next time you eat at a restaurant or order food, think about how you would order in Spanish.",
          contentEs: "Cada mentee pide una comida completa en español (entrada/plato principal/bebida/postre). Da cumplidos sobre el progreso. Anticipa la próxima semana: pasatiempos y actividades. Tarea opcional: la próxima vez que comas en un restaurante o pidas comida, piensa en cómo pedirías en español."
        }
      },
      vocabulary: [
        { es: "Manzana", en: "Apple" },
        { es: "Naranja", en: "Orange" },
        { es: "Plátano / Banana", en: "Banana" },
        { es: "Fresa", en: "Strawberry" },
        { es: "Uva", en: "Grape" },
        { es: "Tomate", en: "Tomato" },
        { es: "Lechuga", en: "Lettuce" },
        { es: "Cebolla", en: "Onion" },
        { es: "Papa / Patata", en: "Potato" },
        { es: "Pollo", en: "Chicken" },
        { es: "Carne / Res", en: "Beef / Meat" },
        { es: "Pescado", en: "Fish" },
        { es: "Huevo", en: "Egg" },
        { es: "Arroz", en: "Rice" },
        { es: "Pan", en: "Bread" },
        { es: "Frijoles", en: "Beans" },
        { es: "Tortilla", en: "Tortilla" },
        { es: "Agua", en: "Water" },
        { es: "Jugo", en: "Juice" },
        { es: "Leche", en: "Milk" },
        { es: "Café", en: "Coffee" },
        { es: "Té", en: "Tea" },
        { es: "Refresco / Soda", en: "Soda / Soft drink" },
        { es: "Desayuno", en: "Breakfast" },
        { es: "Almuerzo / Comida", en: "Lunch" },
        { es: "Cena", en: "Dinner" },
        { es: "Me gusta...", en: "I like..." },
        { es: "No me gusta...", en: "I do not like..." },
        { es: "Me encanta...", en: "I love... (food/things)" },
        { es: "La cuenta, por favor", en: "The check, please" },
        { es: "Mesero / Mesera", en: "Waiter / Waitress" }
      ],
      dialogue: {
        title: "Diálogo de práctica: En el restaurante",
        lines: [
          { speaker: "Mesero", es: "¡Buenas tardes! ¡Bienvenidos! ¿Mesa para cuántos?", en: "Good afternoon! Welcome. Table for how many?" },
          { speaker: "A", es: "¡Buenas tardes! Mesa para dos, por favor.", en: "Good afternoon! Table for two, please." },
          { speaker: "Mesero", es: "Por aquí, por favor. Aquí está el menú.", en: "This way, please. Here is the menú." },
          { speaker: "B", es: "Gracias. ¿Qué nos recomienda?", en: "Thank you. What do you recommend?" },
          { speaker: "Mesero", es: "El pollo con arroz es muy popular. Y la sopa de tomate está deliciosa hoy.", en: "The chicken with rice is very popular. And the tomato soup is delicious today." },
          { speaker: "A", es: "Para mí, el pollo con arroz, por favor.", en: "For me, the chicken with rice, please." },
          { speaker: "B", es: "Yo quiero la sopa de tomate y una ensalada.", en: "I want the tomato soup and a salad." },
          { speaker: "Mesero", es: "Perfecto. ¿Y para tomar?", en: "Perfect. And to drink?" },
          { speaker: "A", es: "Un jugo de naranja, por favor.", en: "An orange juice, please." },
          { speaker: "B", es: "Para mí un agua, por favor.", en: "For me a water, please." },
          { speaker: "Mesero", es: "Muy bien. En un momento les traigo todo.", en: "Very well. I will bring everything in a moment." },
          { speaker: "A", es: "¡La comida estuvo deliciosa! ¿Nos puede traer la cuenta, por favor?", en: "The food was delicious! Can you bring us the check, please?" },
          { speaker: "Mesero", es: "¡Claro! Son trescientos cincuenta pesos en total.", en: "Of course! That is three hundred and fifty pesos total." },
          { speaker: "B", es: "Aquí tiene. ¡Muchas gracias!", en: "Here you go. Thank you very much!" },
          { speaker: "Mesero", es: "¡Gracias a ustedes! ¡Que les vaya bien!", en: "Thank you! Hope it goes well for you!" }
        ]
      },
      activities: [
        "Full Restaurant Roleplay: Create a complete dining experience. Mentor plays the waiter with a written menú (6-8 dishes with prices). Mentee arrives, greets, is seated, reviews menú, asks questions, orders food and drink, receives the food (pretend), compliments the food, asks for the check, pays, and leaves. Practice the entire flow.",
        "Food Preferences Speed Round: Mentor gives two food options and the mentee must choose using full sentences. 'Pollo o pescado?' - 'Me gusta más el pollo.' Do 15 rounds. Then switch - mentee asks the mentor food preference questions.",
        "Build Your Plate: Mentor describes meal categories (desayuno, almuerzo, cena) and the mentee builds a complete plate for each meal in Spanish. For example: 'Para mi desayuno quiero huevos, pan, jugo de naranja, y fruta.' Include at least 3 items per meal."
      ],
      mentorNotes: "Food vocabulary is extensive - do not try to teach every word. Focus on the most common foods the mentees will encounter. The restaurant roleplay is extremely practical and fun. It also combines numbers from Week 5 with new vocabulary, which is great review. Note that some food words vary by country: 'plátano' vs 'banana', 'papa' vs 'patata', 'refresco' vs 'soda' vs 'gaseosa'. Mention this cultural variation. The verb 'gustar' works differently from English - it literally means 'to be pleasing to me'. For now, just teach the fixed phrases 'me gusta' and 'no me gusta' without over-explaining the grammar.",
      mentorNotesEs: "El vocabulario de comida es extenso - no intentes enseñar cada palabra. Enfócate en las comidas más comunes que los mentees encontrarán. El juego de roles del restaurante es extremadamente práctico y divertido. También combina números de la Semana 5 con vocabulario nuevo, lo cuál es un gran repaso. Nota que algunas palabras de comida varían por país: 'plátano' vs 'banana', 'papa' vs 'patata', 'refresco' vs 'soda' vs 'gaseosa'. Menciona esta variación cultural. El verbo 'gustar' funciona diferente al inglés - literalmente significa 'ser agradable para mi'. Por ahora, solo enseña las frases fijas 'me gusta' y 'no me gusta' sin sobreexplicar la gramática.",
      camilaNotes: "Camila, food is a topic you know really well! Share about Costa Rican food - gallo pinto, casado, empanadas, tres leches. Your mentees will love learning about real food from your country. For the restaurant roleplay, you can pretend to be a waiter at a 'soda' (small Costa Rican restaurant). When explaining 'me gusta' in English, say: 'Me gusta = I like. No me gusta = I do not like. Me encanta = I love it.' Use thumbs up and thumbs down gestures. If you are not sure how to say a specific food in English, describe it: 'frijoles - they are small, brown, you cook them. In English: beans.'",
      camilaNotesEs: "¡Camila, la comida es un tema que conoces muy bien! Comparte sobre la comida costarricense - gallo pinto, casado, empanadas, tres leches. A tus mentees les encantará aprender sobre comida real de tu país. Para el juego de roles del restaurante, puedes fingir ser mesera en una 'soda' (restaurante pequeño costarricense). Cuando expliques 'me gusta' en inglés, di: 'Me gusta = I like. No me gusta = I do not like. Me encanta = I love it.' Usa gestos de pulgar arriba y pulgar abajo. Si no estás segura de cómo decir una comida específica en inglés, describela: 'frijoles - they are small, brown, you cook them. In English: beans.'",
      competencies: [
        "Can name at least 15 foods and 5 drinks in Spanish",
        "Can express food preferences using 'me gusta', 'no me gusta', and 'me encanta'",
        "Can order a complete meal at a restaurant in Spanish",
        "Can ask for the menú, order, and ask for the check",
        "Can ask and answer 'Qué te gusta comer/tomar?' questions",
        "Can name the three meals of the day in Spanish",
        "Can describe a simple meal they ate or want to eat"
      ],
      competenciesEs: [
        "Puede nombrar al menos 15 comidas y 5 bebidas en español",
        "Puede expresar preferencias de comida usando 'me gusta', 'no me gusta', y 'me encanta'",
        "Puede pedir una comida completa en un restaurante en español",
        "Puede pedir el menú, ordenar, y pedir la cuenta",
        "Puede hacer y responder preguntas 'Qué te gusta comer/tomar?'",
        "Puede nombrar las tres comidas del día en español",
        "Puede describir una comida simple que comió o quiere comer"
      ]
    },

    // =========================================================================
    // WEEK 8 - Actividades / Activities
    // =========================================================================
    {
      number: 8,
      topic: "Actividades / Activities",
      icon: "⚽",
      description: "Deportes, pasatiempos, tiempo libre, verbos de acción",
      descriptionEn: "Sports, hobbies, free time, action verbs",
      sessionPlan: {
        warmup: {
          duration: "5-10 min",
          activity: "Each mentee orders a meal in Spanish (review Week 7). Then the mentor asks 'Qué hiciste este fin de semana?' (What did you do this weekend?) and introduces the idea of talking about activities.",
          activityEs: "Cada mentee pide una comida en español (repaso Semana 7). Luego el mentor pregunta '¿Qué hiciste este fin de semana?' e introduce la idea de hablar sobre actividades.",
          mentorTip: "This week is very conversational. Use lots of verb actions and act things out. If you say 'nadar' (to swim), mime swimming. If you say 'leer' (to read), mime reading a book. Physical association helps memory a lot. Ask mentees to mime back when they learn a new verb.",
          mentorTipEs: "Esta semana es muy conversacional. Usa muchas acciones verbales y actúalas. Si dices 'nadar', imita nadar. Si dices 'leer', imita leer un libro. La asociación física ayuda mucho a la memoria. Pide a los mentees que imiten de vuelta cuando aprendan un nuevo verbo."
        },
        topicIntro: {
          duration: "5 min",
          content: "Introduce activity categories: (1) Sports: fútbol, basquetbol, tenis, natación, voleibol, beisbol, correr, ciclismo. (2) Indoor hobbies: leer, cocinar, dibujar, pintar, tocar música (guitarra, piano), jugar videojuegos, ver series/películas, escuchar música. (3) Social activities: salir con amigos, ir al cine, ir de compras, bailar, viajar, ir a fiestas. (4) Key verbs: jugar (to play sports/games), tocar (to play instruments), ver (to watch), escuchar (to listen), leer (to read), cocinar (to cook), bailar (to dance), nadar (to swim), correr (to run), caminar (to walk), viajar (to travel). Explain the difference between 'jugar' (sports/games) and 'tocar' (instruments).",
          contentEs: "Introduce categorías de actividades: (1) Deportes: fútbol, basquetbol, tenis, natación, voleibol, beisbol, correr, ciclismo. (2) Pasatiempos en casa: leer, cocinar, dibujar, pintar, tocar música (guitarra, piano), jugar videojuegos, ver series/películas, escuchar música. (3) Actividades sociales: salir con amigos, ir al cine, ir de compras, bailar, viajar, ir a fiestas. (4) Verbos clave: jugar, tocar, ver, escuchar, leer, cocinar, bailar, nadar, correr, caminar, viajar. Explica la diferencia entre 'jugar' (deportes/juegos) y 'tocar' (instrumentos)."
        },
        dialogue: {
          duration: "5 min",
          content: "Practice the hobbies dialogue. Focus on asking 'Qué te gusta hacer en tu tiempo libre?' (What do you like to do in your free time?) and 'Cuál es tu pasatiempo favorito?' (What is your favorite hobby?). Practice answering with 'Me gusta + infinitive verb' structure.",
          contentEs: "Practiquen el diálogo de pasatiempos. Enfóquense en preguntar '¿Qué te gusta hacer en tu tiempo libre?' y '¿Cuál es tu pasatiempo favorito?'. Practiquen responder con la estructura 'Me gusta + verbo en infinitivo'."
        },
        mainConversation: {
          duration: "20-25 min",
          content: "Personalized activity discussion: (1) Each mentee shares their real hobbies and interests. Help them express each one in Spanish. Build sentences: 'En mi tiempo libre me gusta leer y escuchar música.' 'Los fines de semana juego fútbol con mis amigos.' (2) Practice frequency words: siempre (always), a veces (sometimes), nunca (never), todos los días (every day), los fines de semana (on weekends), una vez a la semana (once a week). (3) Combine activities with time: 'Siempre escucho música en la mañana.' 'A veces voy al cine los sábados.' (4) Express abilities: 'Sé nadar' (I know how to swim), 'No sé cocinar' (I do not know how to cook), 'Quiero aprender a bailar' (I want to learn to dance). (5) Weekend plans: practice talking about what you are going to do - 'Voy a jugar fútbol mañana.' 'Este fin de semana voy a ver una película.'",
          contentEs: "Discusión personalizada de actividades: (1) Cada mentee comparte sus pasatiempos e intereses reales. Ayúdalos a expresar cada uno en español. Construyan oraciones: 'En mi tiempo libre me gusta leer y escuchar música.' 'Los fines de semana juego fútbol con mis amigos.' (2) Practiquen palabras de frecuencia: siempre, a veces, nunca, todos los días, los fines de semana, una vez a la semana. (3) Combinen actividades con tiempo: 'Siempre escucho música en la mañana.' 'A veces voy al cine los sábados.' (4) Expresen habilidades: 'Sé nadar', 'No sé cocinar', 'Quiero aprender a bailar'. (5) Planes de fin de semana: practiquen hablar de lo que van a hacer - 'Voy a jugar fútbol mañana.' 'Este fin de semana voy a ver una película.'"
        },
        activity: {
          duration: "10-15 min",
          content: "Activity Charades: Take turns miming an activity (swimming, reading, cooking, playing guitar, etc.) and the other person guesses in Spanish. Then, Weekend Planning Game: The mentor describes a fictional weekend scenario and the mentee must plan their weekend in Spanish. 'Es sábado por la mañana. Hace sol. Qué vas a hacer?' The mentee responds: 'Voy a ir al parque y jugar fútbol.' The mentor adds challenges: 'Pero tu amigo no puede ir. Qué haces ahora?' The mentee must adapt.",
          contentEs: "Charadas de Actividades: Turnense para imitar una actividad (nadar, leer, cocinar, tocar guitarra, etc.) y la otra persona adivina en español. Luego, Juego de Planificación del Fin de Semana: El mentor describe un escenario ficticio de fin de semana y el mentee debe planificar su fin de semana en español. 'Es sábado por la mañana. Hace sol. ¿Qué vas a hacer?' El mentee responde: 'Voy a ir al parque y jugar fútbol.' El mentor agrega desafíos: 'Pero tu amigo no puede ir. ¿Qué haces ahora?' El mentee debe adaptarse."
        },
        wrapup: {
          duration: "5 min",
          content: "Each mentee describes their ideal weekend in 3-4 sentences in Spanish. Give feedback and celebrate how much they have learned. Preview next week: the final review session with animals, nature, and a celebration of everything learned. Optional homework: describe your actual weekend plans in Spanish - write 5 sentences.",
          contentEs: "Cada mentee describe su fin de semana ideal en 3-4 oraciones en español. Da retroalimentación y celebra cuánto han aprendido. Anticipa la próxima semana: la sesión final de repaso con animales, naturaleza, y una celebración de todo lo aprendido. Tarea opcional: describe tus planes reales del fin de semana en español - escribe 5 oraciones."
        }
      },
      vocabulary: [
        { es: "Fútbol", en: "Soccer / Football" },
        { es: "Basquetbol", en: "Basketball" },
        { es: "Tenis", en: "Tennis" },
        { es: "Natación / Nadar", en: "Swimming / To swim" },
        { es: "Voleibol", en: "Volleyball" },
        { es: "Correr", en: "To run" },
        { es: "Leer", en: "To read" },
        { es: "Cocinar", en: "To cook" },
        { es: "Dibujar", en: "To draw" },
        { es: "Pintar", en: "To paint" },
        { es: "Tocar (música)", en: "To play (music/instrument)" },
        { es: "Jugar (deportes)", en: "To play (sports/games)" },
        { es: "Ver series / películas", en: "To watch series / movies" },
        { es: "Escuchar música", en: "To listen to music" },
        { es: "Bailar", en: "To dance" },
        { es: "Viajar", en: "To travel" },
        { es: "Salir con amigos", en: "To go out with friends" },
        { es: "Ir al cine", en: "To go to the movies" },
        { es: "Ir de compras", en: "To go shopping" },
        { es: "Caminar", en: "To walk" },
        { es: "Tiempo libre", en: "Free time" },
        { es: "Pasatiempo", en: "Hobby" },
        { es: "Siempre", en: "Always" },
        { es: "A veces", en: "Sometimes" },
        { es: "Nunca", en: "Never" },
        { es: "Todos los días", en: "Every day" },
        { es: "Los fines de semana", en: "On weekends" }
      ],
      dialogue: {
        title: "Diálogo de práctica: Hablando de pasatiempos",
        lines: [
          { speaker: "A", es: "¿Qué te gusta hacer en tu tiempo libre?", en: "What do you like to do in your free time?" },
          { speaker: "B", es: "Me gusta mucho jugar fútbol y escuchar música. ¿Y a ti?", en: "I really like to play soccer and listen to music. And you?" },
          { speaker: "A", es: "A mí me gusta leer y cocinar. También me gusta ver series.", en: "I like to read and cook. I also like to watch series." },
          { speaker: "B", es: "¿Qué series te gustan?", en: "What series do you like?" },
          { speaker: "A", es: "Me gustan las series de misterio. ¿Y tú, qué música escuchas?", en: "I like mystery series. And you, what music do you listen to?" },
          { speaker: "B", es: "Escucho de todo, pero me encanta la música latina.", en: "I listen to everything, but I love Latin music." },
          { speaker: "A", es: "¿Sabes bailar salsa?", en: "Do you know how to dance salsa?" },
          { speaker: "B", es: "¡Un poco! Estoy aprendiendo. Es muy divertido.", en: "A little! I am learning. It is very fun." },
          { speaker: "A", es: "¿Qué vas a hacer este fin de semana?", en: "What are you going to do this weekend?" },
          { speaker: "B", es: "Voy a jugar fútbol el sábado y el domingo voy a ver una película con mis amigos.", en: "I am going to play soccer on Saturday and on Sunday I am going to watch a movie with my friends." },
          { speaker: "A", es: "¡Qué bien! Yo voy a cocinar algo nuevo y leer un libro.", en: "How nice! I am going to cook something new and read a book." },
          { speaker: "B", es: "¡Suena muy bien! ¡Que disfrutes tu fin de semana!", en: "Sounds great! Enjoy your weekend!" },
          { speaker: "A", es: "¡Igualmente! ¡Nos vemos la próxima semana!", en: "Likewise! See you next week!" }
        ]
      },
      activities: [
        "Activity Charades: Take turns miming sports and hobbies. The guesser must say the activity in Spanish. Include at least 12 different activities. Give bonus points if the guesser can also make a full sentence: 'Tú estás nadando!' or 'A ti te gusta cocinar!'",
        "Weekend Planning Challenge: Mentor describes different weekend scenarios (rainy day, sunny day, visiting a new city, staying home sick) and the mentee must plan activities for each scenario in Spanish. Must include at least 3 activities per scenario with frequency words.",
        "Hobby Interview: Mentees interview each other about their hobbies using at least 6 different questions: 'Qué te gusta hacer?', 'Cada cuánto lo haces?', 'Desde cuándo lo haces?', 'Con quién lo haces?', 'Dónde lo haces?', 'Qué quieres aprender a hacer?' Then present what they learned about the other person."
      ],
      mentorNotes: "This week is great for building conversation skills because hobbies are personal and everyone has something to share. The key grammar point is 'me gusta + infinitive verb' and 'voy a + infinitive verb' for future plans. Do not worry about full verb conjugations - just these two structures will let mentees express a lot. Common mistake: saying 'yo juego guitarra' instead of 'yo toco guitarra'. Remind them: jugar = sports/games, tocar = instruments. Also, 'fútbol' in Latin América means soccer, not American football.",
      mentorNotesEs: "Esta semana es genial para construir habilidades de conversación porque los pasatiempos son personales y todos tienen algo que compartir. El punto gramatical clave es 'me gusta + verbo infinitivo' y 'voy a + verbo infinitivo' para planes futuros. No te preocupes por conjugaciones verbales completas - solo estas dos estructuras permitirán a los mentees expresar mucho. Error común: decir 'yo juego guitarra' en vez de 'yo toco guitarra'. Recuérdales: jugar = deportes/juegos, tocar = instrumentos. También, 'fútbol' en Latinoamérica es soccer, no American football.",
      camilaNotes: "Camila, this is a fun conversational week! Talk about what YOU like to do - your mentees want to know about your hobbies too. If you like to dance, show a little! If you like to cook, talk about your favorite recipe. For the key difference jugar vs tocar, you can explain in English: 'jugar = play sports, like jugar fútbol. tocar = play music, like tocar guitarra. They are different words in Spanish.' For future plans, teach the simple 'voy a + verb' structure: 'I am going to = voy a. Voy a comer. Voy a estudiar. Voy a dormir.' This is very easy and very useful.",
      camilaNotesEs: "¡Camila, esta es una semana conversacional divertida! Habla de lo que A TI te gusta hacer - tus mentees quieren saber de tus pasatiempos también. Si te gusta bailar, ¡muestra un poco! Si te gusta cocinar, habla de tu receta favorita. Para la diferencia clave jugar vs tocar, puedes explicar en inglés: 'jugar = play sports, like jugar fútbol. tocar = play music, like tocar guitarra. They are different words in Spanish.' Para planes futuros, enseña la estructura simple 'voy a + verbo': 'I am going to = voy a. Voy a comer. Voy a estudiar. Voy a dormir.' Es muy fácil y muy útil.",
      competencies: [
        "Can name at least 8 sports and activities in Spanish",
        "Can express hobbies using 'me gusta + infinitive'",
        "Can distinguish between 'jugar' (sports) and 'tocar' (instruments)",
        "Can use frequency words (siempre, a veces, nunca, todos los días)",
        "Can describe weekend plans using 'voy a + infinitive'",
        "Can ask and answer questions about hobbies and free time",
        "Can express ability using 'sé + infinitive' (sé nadar, sé cocinar)",
        "Can have a 2-minute conversation about hobbies and activities"
      ],
      competenciesEs: [
        "Puede nombrar al menos 8 deportes y actividades en español",
        "Puede expresar pasatiempos usando 'me gusta + infinitivo'",
        "Puede distinguir entre 'jugar' (deportes) y 'tocar' (instrumentos)",
        "Puede usar palabras de frecuencia (siempre, a veces, nunca, todos los días)",
        "Puede describir planes de fin de semana usando 'voy a + infinitivo'",
        "Puede hacer y responder preguntas sobre pasatiempos y tiempo libre",
        "Puede expresar habilidad usando 'sé + infinitivo' (sé nadar, sé cocinar)",
        "Puede tener una conversación de 2 minutos sobre pasatiempos y actividades"
      ]
    },

    // =========================================================================
    // WEEK 9 - Repaso y Cierre / Review & Closing
    // =========================================================================
    {
      number: 9,
      topic: "Repaso y Cierre / Review & Closing",
      icon: "🎉",
      description: "Animales, plantas, medio ambiente, repaso general, celebración final",
      descriptionEn: "Animals, plants, environment, general review, final celebration",
      sessionPlan: {
        warmup: {
          duration: "5-10 min",
          activity: "The mentor greets everyone entirely in Spanish and has a short natural conversation touching on previous topics: '¿Cómo están? ¿Qué hicieron este fin de semana? ¿Comieron algo rico?' This warms up all the vocabulary from past weeks and shows mentees how much they can now understand.",
          activityEs: "El mentor saluda a todos completamente en español y tiene una conversación corta natural tocando temas anteriores: '¿Cómo están? ¿Qué hicieron este fin de semana? ¿Comieron algo rico?' Esto calienta todo el vocabulario de semanas pasadas y muestra a los mentees cuánto pueden entender ahora.",
          mentorTip: "This final session should feel like a celebration. The mentees have come a long way in 9 weeks. Be generous with compliments and encouragement. Even small progress deserves recognition. Start with a moment of reflection - have everyone say one thing they are proud of learning.",
          mentorTipEs: "Esta sesión final debe sentirse como una celebración. Los mentees han recorrido un largo camino en 9 semanas. Sé generoso con cumplidos y ánimo. Incluso el progreso pequeño merece reconocimiento. Empieza con un momento de reflexión - que todos digan una cosa de la que están orgullosos de haber aprendido."
        },
        topicIntro: {
          duration: "5 min",
          content: "Introduce the final new vocabulary theme: animals and nature. (1) Common animals: perro, gato, pájaro, pez, caballo, vaca, cerdo, gallina, mariposa, serpiente, mono, oso, león, elefante, delfín, tortuga. (2) Nature vocabulary: árbol, flor, planta, bosque, río, mar/océano, montaña, playa, sol, luna, estrella, cielo, lluvia, nieve. (3) Brief environmental vocabulary: naturaleza, medio ambiente, contaminación, reciclar, basura, aire limpio, agua limpia. Explain that environmental awareness (cuidar el medio ambiente) is important in Latin American culture.",
          contentEs: "Introduce el tema de vocabulario final nuevo: animales y naturaleza. (1) Animales comunes: perro, gato, pájaro, pez, caballo, vaca, cerdo, gallina, mariposa, serpiente, mono, oso, león, elefante, delfín, tortuga. (2) Vocabulario de naturaleza: árbol, flor, planta, bosque, río, mar/océano, montaña, playa, sol, luna, estrella, cielo, lluvia, nieve. (3) Vocabulario ambiental breve: naturaleza, medio ambiente, contaminación, reciclar, basura, aire limpio, agua limpia. Explica que la conciencia ambiental (cuidar el medio ambiente) es importante en la cultura latinoamericana."
        },
        dialogue: {
          duration: "5 min",
          content: "Practice the final celebration dialogue. This dialogue intentionally reviews vocabulary from all previous weeks: greetings, introductions, feelings, family, numbers, food, activities, and now animals/nature. It simulates two friends reflecting on what they learned and saying goodbye.",
          contentEs: "Practiquen el diálogo de celebración final. Este diálogo intencionalmente repasa vocabulario de todas las semanas anteriores: saludos, presentaciones, sentimientos, familia, números, comida, actividades, y ahora animales/naturaleza. Simula dos amigos reflexionando sobre lo que aprendieron y despidiéndose."
        },
        mainConversation: {
          duration: "20-25 min",
          content: "Grand review through conversation: (1) Introduction round: each mentee gives their complete self-introduction from Week 3 (name, age, country, university, major, birthday). (2) Family and people: each person describes one family member including their occupation. (3) Numbers challenge: rapid-fire numbers from 1-1000. Then prices: 'Cuánto cuesta...?' (4) Objects around us: name 5 things in your room with prepositions. (5) Food ordering: quick restaurant roleplay. (6) Activities: describe your ideal weekend in 3 sentences using frequency words. (7) New vocabulary integration: use animals and nature to practice sentence building: 'Hay muchos árboles en el parque', 'Me gustan los delfines', 'Quiero viajar a la playa'. (8) Open conversation: mentor leads a natural conversation in Spanish (with English support) that covers multiple topics - this shows mentees how much they have really learned.",
          contentEs: "Gran repaso a través de conversación: (1) Ronda de introducción: cada mentee hace su presentación personal completa de la Semana 3 (nombre, edad, país, universidad, carrera, cumpleaños). (2) Familia y personas: cada persona describe un familiar incluyendo su ocupación. (3) Desafío de números: números rápidos del 1-1000. Luego precios: 'Cuánto cuesta...?' (4) Objetos a nuestro alrededor: nombra 5 cosas en tu cuarto con preposiciones. (5) Pedir comida: juego de roles rápido del restaurante. (6) Actividades: describe tu fin de semana ideal en 3 oraciones usando palabras de frecuencia. (7) Integración de vocabulario nuevo: usa animales y naturaleza para practicar construcción de oraciones. (8) Conversación abierta: el mentor lidera una conversación natural en español (con apoyo en inglés) que cubre múltiples temas."
        },
        activity: {
          duration: "10-15 min",
          content: "Final Fiesta activities: (1) Vocabulary Relay: Mentor says a category (food, family, animals, objects, activities) and mentees must say as many words as they can in that category in 30 seconds. Keep score. (2) Complete Conversation Challenge: Each mentee must have a 2-minute conversation in Spanish with the mentor covering at least 4 different topic areas. The mentor can help, but the mentee should lead. (3) Compliment Circle: Each person says something nice about another person in Spanish: 'Tú eres muy inteligente', 'Me gusta tu energía', 'Eres un buen amigo/amiga.'",
          contentEs: "Actividades de la Fiesta Final: (1) Relevo de Vocabulario: El mentor dice una categoría (comida, familia, animales, objetos, actividades) y los mentees deben decir tantas palabras como puedan en esa categoría en 30 segundos. Lleven puntaje. (2) Desafío de Conversación Completa: Cada mentee debe tener una conversación de 2 minutos en español con el mentor cubriendo al menos 4 áreas temáticas diferentes. El mentor puede ayudar, pero el mentee debe liderar. (3) Círculo de Cumplidos: Cada persona dice algo bonito sobre otra persona en español."
        },
        wrapup: {
          duration: "5 min",
          content: "Closing ceremony: (1) Each mentee shares their favorite thing they learned in the 9 weeks. (2) Mentors share what they enjoyed most about teaching each mentee. (3) Exchange contact information and encouragement to keep practicing. (4) Final group farewell in Spanish: 'Fue un placer aprender con ustedes. Les deseo mucho éxito. ¡Hasta siempre! ¡Nunca dejen de practicar español!' Remind mentees of resources to continue learning: apps like Duolingo, Spanish music, telenovelas, podcasts.",
          contentEs: "Ceremonia de cierre: (1) Cada mentee comparte su cosa favorita que aprendió en las 9 semanas. (2) Los mentores comparten lo que más disfrutaron de enseñar a cada mentee. (3) Intercambien información de contacto y ánimo para seguir practicando. (4) Despedida grupal final en español: 'Fue un placer aprender con ustedes. Les deseo mucho éxito. ¡Hasta siempre! ¡Nunca dejen de practicar español!' Recuerda a los mentees de recursos para seguir aprendiendo: apps como Duolingo, música en español, telenovelas, podcasts."
        }
      },
      vocabulary: [
        { es: "Perro", en: "Dog" },
        { es: "Gato", en: "Cat" },
        { es: "Pájaro", en: "Bird" },
        { es: "Pez", en: "Fish" },
        { es: "Caballo", en: "Horse" },
        { es: "Vaca", en: "Cow" },
        { es: "Gallina", en: "Chicken (hen)" },
        { es: "Mariposa", en: "Butterfly" },
        { es: "Serpiente", en: "Snake" },
        { es: "Mono", en: "Monkey" },
        { es: "León", en: "Lion" },
        { es: "Delfín", en: "Dolphin" },
        { es: "Tortuga", en: "Turtle" },
        { es: "Árbol", en: "Tree" },
        { es: "Flor", en: "Flower" },
        { es: "Planta", en: "Plant" },
        { es: "Bosque", en: "Forest" },
        { es: "Río", en: "River" },
        { es: "Mar / Océano", en: "Sea / Ocean" },
        { es: "Montaña", en: "Mountain" },
        { es: "Playa", en: "Beach" },
        { es: "Sol", en: "Sun" },
        { es: "Luna", en: "Moon" },
        { es: "Estrella", en: "Star" },
        { es: "Naturaleza", en: "Nature" },
        { es: "Medio ambiente", en: "Environment" },
        { es: "Contaminación", en: "Pollution" },
        { es: "Reciclar", en: "To recycle" },
        { es: "Fue un placer", en: "It was a pleasure" },
        { es: "Mucho éxito", en: "Much success" }
      ],
      dialogue: {
        title: "Diálogo de práctica: Celebración y despedida final",
        lines: [
          { speaker: "A", es: "¡No puedo creer que ya es nuestra última clase!", en: "I cannot believe it is already our last class!" },
          { speaker: "B", es: "¡Lo sé! El tiempo pasó muy rápido. Aprendí mucho.", en: "I know! Time went by very fast. I learned a lot." },
          { speaker: "A", es: "Yo también. ¿Recuerdas el primer día? No sabía decir ni 'hola' en español.", en: "Me too. Do you remember the first day? I did not know how to say even 'hello' in Spanish." },
          { speaker: "B", es: "¡Jaja, sí! Y ahora podemos tener una conversación completa.", en: "Haha, yes! And now we can have a complete conversation." },
          { speaker: "A", es: "¿Qué fue tu tema favorito?", en: "What was your favorite topic?" },
          { speaker: "B", es: "Me gustó mucho la semana de comida. ¡Ahora puedo pedir en un restaurante en español!", en: "I really liked the food week. Now I can order at a restaurant in Spanish!" },
          { speaker: "A", es: "A mí me gustaron los números y las compras. Y hablar de mi familia.", en: "I liked numbers and shopping. And talking about my family." },
          { speaker: "B", es: "¿Qué vas a hacer para seguir practicando?", en: "What are you going to do to keep practicing?" },
          { speaker: "A", es: "Voy a escuchar música en español y ver series con subtítulos.", en: "I am going to listen to music in Spanish and watch series with subtitles." },
          { speaker: "B", es: "¡Buena idea! Yo voy a usar Duolingo todos los días.", en: "Good idea! I am going to use Duolingo every day." },
          { speaker: "A", es: "Quiero agradecer a nuestros mentores. ¡Fueron increíbles!", en: "I want to thank our mentors. They were incredible!" },
          { speaker: "B", es: "¡Sí! Muchas gracias por todo. Aprendimos mucho con ustedes.", en: "Yes! Thank you very much for everything. We learned a lot with you." },
          { speaker: "A", es: "Fue un placer. Los voy a extrañar.", en: "It was a pleasure. I am going to miss you." },
          { speaker: "B", es: "¡Igualmente! Mantengamos el contacto. ¡Hasta siempre, amigos!", en: "Likewise! Let us stay in touch. Until forever, friends!" },
          { speaker: "A", es: "¡Hasta siempre! ¡Les deseo mucho éxito!", en: "Until forever! I wish you much success!" }
        ]
      },
      activities: [
        "Vocabulary Relay Race: Mentor calls out categories (animals, food, family, classroom objects, feelings, sports) and mentees have 30 seconds per category to say as many words as possible. Track scores across all categories. Grand champion is the one with the most total words.",
        "2-Minute Conversation Challenge: Each mentee must sustain a conversation in Spanish for 2 full minutes with the mentor. The conversation must naturally touch on at least 4 topic areas from the 9 weeks. Mentor can help with vocabulary but the mentee drives the conversation.",
        "Compliment and Memory Circle: Each person gives a compliment in Spanish to every other person AND shares their favorite memory from the 9-week program. Use learned structures: 'Me gustó cuando...', 'Tú eres muy...', 'Mi momento favorito fue...'"
      ],
      mentorNotes: "This is the farewell session. The priority is celebration and confidence building, not new content. The animals and nature vocabulary is lighter this week because the focus is on reviewing everything they have learned. End the session on a high note. If a mentee struggles during the review, gently help them and frame it as progress - 'Remember when you did not know this word? Now you almost have it!' Share resources for continued learning and genuinely encourage them to keep going. Exchange social media or email if appropriate.",
      mentorNotesEs: "Esta es la sesión de despedida. La prioridad es celebración y construcción de confianza, no contenido nuevo. El vocabulario de animales y naturaleza es más ligero esta semana porque el enfoque está en repasar todo lo que han aprendido. Termina la sesión en una nota alta. Si un mentee tiene dificultades durante el repaso, ayúdalo gentilmente y enmárcalo como progreso - '¿Recuerdas cuándo no sabías esta palabra? ¡Ahora casi la tienes!' Comparte recursos para seguir aprendiendo y anímalos genuinamente a seguir adelante. Intercambien redes sociales o correo si es apropiado.",
      camilaNotes: "Camila, this is a special week! Make it feel like a party. You can share your favorite moment from the program, tell the mentees what impressed you about their learning, and encourage them to keep practicing. For the review, do not stress about covering everything perfectly - the goal is to show them how MUCH they know now compared to Week 1. If you want, you can share a fun fact about an animal from Costa Rica (like sloths - perezosos, toucans - tucanes, or monkeys - monos). For the goodbye, you can say: 'I am very proud of you. Keep practicing Spanish. You can do it! = Estoy muy orgullosa de ustedes. Sigan practicando español. ¡Ustedes pueden!'",
      camilaNotesEs: "¡Camila, esta es una semana especial! Haz que se sienta como una fiesta. Puedes compartir tu momento favorito del programa, decirles a los mentees qué te impresionó de su aprendizaje, y animarlos a seguir practicando. Para el repaso, no te estreses por cubrir todo perfectamente - el objetivo es mostrarles CUÁNTO saben ahora comparado con la Semana 1. Si quieres, puedes compartir un dato curioso sobre un animal de Costa Rica (como perezosos, tucanes, o monos). Para la despedida, puedes decir: 'I am very proud of you. Keep practicing Spanish. You can do it! = Estoy muy orgullosa de ustedes. Sigan practicando español. ¡Ustedes pueden!'",
      competencies: [
        "Can name at least 10 animals in Spanish",
        "Can name at least 5 nature-related words in Spanish",
        "Can deliver a complete self-introduction without assistance",
        "Can sustain a 2-minute conversation in Spanish covering multiple topics",
        "Can greet, converse about feelings, family, food, and activities, and say goodbye",
        "Can use ser, estar, tener, gustar, and ir a + infinitive correctly in context",
        "Can handle basic real-world scenarios (shopping, restaurant, meeting someone new)",
        "Can express likes, dislikes, abilities, and future plans in Spanish"
      ],
      competenciesEs: [
        "Puede nombrar al menos 10 animales en español",
        "Puede nombrar al menos 5 palabras relacionadas con la naturaleza en español",
        "Puede hacer una presentación personal completa sin asistencia",
        "Puede sostener una conversación de 2 minutos en español cubriendo multiples temas",
        "Puede saludar, conversar sobre sentimientos, familia, comida, y actividades, y despedirse",
        "Puede usar ser, estar, tener, gustar, e ir a + infinitivo correctamente en contexto",
        "Puede manejar escenarios básicos del mundo real (compras, restaurante, conocer a alguien nuevo)",
        "Puede expresar gustos, disgustos, habilidades y planes futuros en español"
      ]
    }
  ],

  // ===========================================================================
  // MENTEE INFORMATION
  // ===========================================================================
  menteeInfo: {
    obioma: {
      name: "Obioma Nmesoma Favour",
      country: "Nigeria",
      countryEs: "Nigeria",
      timezone: "UTC+1",
      mentor: "Diego",
      notes: "From Nigeria. Help with Spanish pronunciation of vowels which are similar to many Nigerian languages. Country in Spanish: Nigeria."
    },
    ricarda: {
      name: "Ricarda Harig",
      country: "Germany",
      countryEs: "Alemania",
      timezone: "UTC+2",
      mentor: "Diego",
      notes: "From Germany (Alemania in Spanish). German speakers may find Spanish pronunciation relatively straightforward. Country in Spanish: Alemania."
    },
    juliette: {
      name: "Juliette BESSARD",
      country: "France",
      countryEs: "Francia",
      timezone: "UTC+2",
      mentor: "Camila",
      notes: "From France (Francia in Spanish). French and Spanish share many cognates which can help with vocabulary. Country in Spanish: Francia."
    },
    ahmet: {
      name: "Ahmet Melih Seker",
      country: "Turkey",
      countryEs: "Turquía",
      timezone: "UTC+3",
      mentor: "Camila",
      notes: "From Turkey (Turquía in Spanish). Turkish vowel system is similar to Spanish which helps with pronunciation. Country in Spanish: Turquía."
    }
  },

  // ===========================================================================
  // MENTOR INFORMATION
  // ===========================================================================
  mentorInfo: {
    diego: {
      name: "Diego",
      country: "México",
      role: "Lead Mentor",
      mentees: ["Obioma Nmesoma Favour", "Ricarda Harig"],
      languageLevel: "Spanish native, English fluent",
      notes: "Diego is from México and speaks both Spanish and English fluently. He can conduct sessions bilingually with ease."
    },
    camila: {
      name: "Camila",
      country: "Costa Rica",
      role: "Mentor",
      mentees: ["Juliette BESSARD", "Ahmet Melih Seker"],
      languageLevel: "Spanish native, English intermediate (level 2-3 out of 5)",
      notes: "Camila is from Costa Rica. Her English is intermediate so she may need the bilingual support notes (camilaNotes) to help explain concepts in English. Encourage her to use simple English, gestures, and visuals when her English vocabulary is limited."
    }
  },

  // ===========================================================================
  // PROGRAM METADATA
  // ===========================================================================
  programInfo: {
    name: "IFSA Spanish Language School 2026",
    duration: "9 weeks",
    sessionLength: "50-60 minutes per session",
    format: "Virtual one-on-one or small group sessions via video call",
    goal: "Equip international students with basic conversational Spanish skills for real-world situations including greetings, self-introduction, shopping, ordering food, and discussing hobbies and interests.",
    approach: "Communicative method with emphasis on practical dialogue, roleplay, and cultural exchange. Mentors speak primarily in Spanish with English support as needed. Each session includes warm-up, topic introduction, dialogue practice, main conversation, interactive activity, and wrap-up.",
    year: 2026
  }
};

// Export for use in other modules
if (typeof module !== "undefined" && module.exports) {
  module.exports = { LESSON_DATA };
}
