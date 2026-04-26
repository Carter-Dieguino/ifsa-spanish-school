/* ============================================
   IFSA Spanish School 2026 - Resources Data
   Extracted from:
   - [TEACHING GUIDELINES] for Spanish School 2026 Mentors.docx
   - [MATERIAL] Spanish Language School 2026.docx
   ============================================ */

const RESOURCES_DATA = {
  // ---- Teaching Guidelines docs (mentor-only) ----
  mentorDocs: [
    {
      icon: '📘',
      title: 'Teaching Guidelines (PDF/Word)',
      subtitle: 'Guía oficial IFSA para mentores · 9 semanas',
      url: 'resources/docs/teaching-guidelines.docx',
      type: 'docx',
      download: true,
    },
    {
      icon: '📚',
      title: 'Material Spanish School 2026 (Word completo)',
      subtitle: 'Documento original con todas las lecciones · 19 MB',
      url: 'resources/docs/material-spanish-school-2026.docx',
      type: 'docx',
      download: true,
    },
    {
      icon: '🌐',
      title: 'Material — Google Doc original',
      subtitle: 'Versión online (solo lectura) — descárgala para editar',
      url: 'https://docs.google.com/document/d/1DPjUNDrjlWy_ekU4fGZ0_SzIS4GIRxrM/edit#heading=h.p0nl0q3oloc7',
      type: 'gdoc',
    },
    {
      icon: '✉️',
      title: 'Contacto Language Sub-Commission',
      subtitle: 'Soporte oficial IFSA',
      url: 'mailto:language@ifsa.net',
      type: 'email',
    },
  ],

  // ---- Per-week resources (mentor + mentee) ----
  // Each week has: audios (downloadable), practice (external)
  weeks: [
    {
      week: 1,
      topic: 'Basic Things',
      icon: '🌱',
      audios: [],
      practice: [
        { icon: '🔤', title: 'The Spanish Alphabet', subtitle: 'Guía completa con audio · SpanishDict', url: 'https://www.spanishdict.com/guide/the-spanish-alphabet', type: 'web' },
        { icon: '🔊', title: 'Spanish Pronunciation', subtitle: 'Cómo pronunciar cada letra · StudySpanish', url: 'https://studyspanish.com/pronunciation', type: 'web' },
        { icon: '⏱️', title: 'Past · Present · Future', subtitle: 'Practica los tres tiempos verbales', url: 'https://aprenderespanol.org/ejercicios/verbos/tiempos/pasado-presente-futuro-1', type: 'web' },
        { icon: '🧩', title: 'Subjects & Tenses', subtitle: 'Sujetos y tiempos juntos', url: 'https://www.esfacil.eu/en/verbs/practise/tenses.html#/1', type: 'web' },
        { icon: '❓', title: 'Question Words', subtitle: 'Palabras interrogativas · TheSpanishExperiment', url: 'https://www.thespanishexperiment.com/learn-spanish/question-words', type: 'web' },
        { icon: '🔀', title: 'Question Words — Deep Dive', subtitle: 'Guía con ejemplos · BaseLang', url: 'https://baselang.com/blog/grammar/spanish-question-words/', type: 'web' },
        { icon: '⚖️', title: 'Ser vs Estar', subtitle: 'La gran diferencia explicada · BaseLang', url: 'https://baselang.com/blog/grammar/ser-vs-estar/', type: 'web' },
        { icon: '📖', title: 'Spanish Preterite Tense', subtitle: 'Verbos en pasado · StudySpanish', url: 'https://studyspanish.com/grammar/lessons/preterite', type: 'web' },
        { icon: '📚', title: 'Spanish Grammar Lessons', subtitle: 'Curso completo gratis · StudySpanish', url: 'https://studyspanish.com/grammar', type: 'web' },
      ],
    },
    {
      week: 2,
      topic: 'Greetings',
      icon: '👋',
      audios: [
        { icon: '🔊', title: 'Audio · Greetings vocabulary', subtitle: 'Time to Practice 2', url: 'resources/audio/week2-greetings.m4a', type: 'audio', download: true },
      ],
      practice: [
        { icon: '🤝', title: 'Greetings in Spanish', subtitle: 'Diferentes formas de saludar · TheSpanishExperiment', url: 'https://www.thespanishexperiment.com/learn-spanish/greetings', type: 'web' },
        { icon: '👋', title: 'Spanish Greetings — Full Guide', subtitle: 'Saludos formales e informales · BaseLang', url: 'https://baselang.com/blog/vocabulary/spanish-greetings/', type: 'web' },
        { icon: '😊', title: 'Emotions in Spanish', subtitle: 'Vocabulario de sentimientos · BaseLang', url: 'https://baselang.com/blog/vocabulary/emotions-in-spanish/', type: 'web' },
        { icon: '💬', title: 'Feelings & Emotions', subtitle: 'Buscador con ejemplos · SpanishDict', url: 'https://www.spanishdict.com/translate/feelings', type: 'web' },
      ],
    },
    {
      week: 3,
      topic: 'Self Introduction',
      icon: '🪪',
      audios: [
        { icon: '🔊', title: 'Audio · Self Introduction', subtitle: 'Time to Practice 3', url: 'resources/audio/week3-self-intro.m4a', type: 'audio', download: true },
      ],
      practice: [
        { icon: '🎮', title: 'Kahoot — Self introduction', subtitle: 'Modo clásico · entra a kahoot.it con el PIN', url: 'https://play.kahoot.it/v2/lobby?quizId=6d226a9d-f2a9-4bcb-ad6d-bc55b0717e56', type: 'kahoot' },
      ],
    },
    {
      week: 4,
      topic: 'People · Family & Occupation',
      icon: '👨‍👩‍👧',
      audios: [
        { icon: '🔊', title: 'Audio · Dialogue 1 (Family)', subtitle: '', url: 'resources/audio/week4-dialogue1-family.m4a', type: 'audio', download: true },
        { icon: '🔊', title: 'Audio · Dialogue 2 (Family)', subtitle: '', url: 'resources/audio/week4-dialogue2-family.m4a', type: 'audio', download: true },
        { icon: '🔊', title: 'Audio · Dialogue 3 (Occupation)', subtitle: '', url: 'resources/audio/week4-dialogue3-occupation.m4a', type: 'audio', download: true },
      ],
      practice: [
        { icon: '👨‍👩‍👧', title: 'Family vocabulary practice', subtitle: 'Miembros de la familia · AprenderEspañol', url: 'https://aprenderespanol.org/ejercicios/vocabulario/familia/familia-miembros', type: 'web' },
        { icon: '👪', title: 'Family in Spanish — Full Guide', subtitle: 'Vocabulario completo · BaseLang', url: 'https://baselang.com/blog/vocabulary/family-in-spanish/', type: 'web' },
        { icon: '🎧', title: 'Listening — La casa de mis abuelos', subtitle: 'Comprensión auditiva · Lingua', url: 'https://lingua.com/spanish/listening/la-casa-de-mis-abuelos/', type: 'web' },
      ],
    },
    {
      week: 5,
      topic: 'Calculation · Numbers',
      icon: '🔢',
      audios: [
        { icon: '🔊', title: 'Audio · Dialogue 4 (Numbers)', subtitle: '', url: 'resources/audio/week5-dialogue4-numbers.m4a', type: 'audio', download: true },
      ],
      practice: [
        { icon: '🔢', title: 'Numbers exercise', subtitle: 'Práctica al final de la página', url: 'https://holaquepasa.com/the-numbers-in-spanish/', type: 'web' },
        { icon: '📝', title: 'Numbers quiz', subtitle: 'Test de números cardinales', url: 'https://studyspanish.com/grammar/test/cardnum3', type: 'web' },
      ],
    },
    {
      week: 6,
      topic: 'Things Around Us',
      icon: '🏠',
      audios: [
        { icon: '🔊', title: 'Audio · Dialogue 5 (House)', subtitle: '', url: 'resources/audio/week6-dialogue5-house.m4a', type: 'audio', download: true },
      ],
      practice: [
        { icon: '🛋️', title: 'Parts of the house', subtitle: 'Vocabulario completo de la casa', url: 'https://vamospanish.com/valencia/discover/parts-of-the-house-in-spanish-vocabulary-guide/', type: 'web' },
      ],
    },
    {
      week: 7,
      topic: 'Food & Beverage',
      icon: '🍽️',
      audios: [
        { icon: '🔊', title: 'Audio · Dialogue 6 (Food)', subtitle: '', url: 'resources/audio/week7-dialogue6-food.m4a', type: 'audio', download: true },
      ],
      practice: [
        { icon: '🍴', title: 'Food in Spanish — Full Guide', subtitle: 'Vocabulario de comida y bebida · BaseLang', url: 'https://baselang.com/blog/vocabulary/food-in-spanish/', type: 'web' },
        { icon: '🥗', title: 'Spanish Food Vocabulary', subtitle: 'Lista organizada por categorías · FluentU', url: 'https://www.fluentu.com/blog/spanish/spanish-food-vocabulary/', type: 'web' },
      ],
    },
    {
      week: 8,
      topic: 'Activities · Hobbies',
      icon: '⚽',
      audios: [],
      practice: [
        { icon: '🎨', title: 'Hobbies in Spanish — Full Guide', subtitle: 'Vocabulario de hobbies y deportes · BaseLang', url: 'https://baselang.com/blog/vocabulary/hobbies-in-spanish/', type: 'web' },
        { icon: '🎮', title: 'Hobbies translator', subtitle: 'Buscador con ejemplos · SpanishDict', url: 'https://www.spanishdict.com/translate/hobbies', type: 'web' },
        { icon: '🏃', title: 'Hobbies & Activities', subtitle: 'Cómo hablar de tus hobbies · SpanishUnlocked', url: 'https://spanishunlocked.com/hobbies-activities-spanish/', type: 'web' },
      ],
    },
    {
      week: 9,
      topic: 'Animals & Plants',
      icon: '🌳',
      audios: [],
      practice: [
        { icon: '🐛', title: 'Insects in Spanish', subtitle: 'Vocabulario de insectos · BaseLang', url: 'https://baselang.com/blog/vocabulary/insects-in-spanish/', type: 'web' },
        { icon: '🐄', title: 'Animals in Spanish', subtitle: 'Animales de granja, salvajes y mascotas · BaseLang', url: 'https://baselang.com/blog/vocabulary/animals-in-spanish/', type: 'web' },
        { icon: '🦁', title: 'Animals translator', subtitle: 'Más vocabulario de animales · SpanishDict', url: 'https://www.spanishdict.com/translate/animals', type: 'web' },
        { icon: '📰', title: 'Reading exercises', subtitle: 'Lecturas con preguntas · Lingua', url: 'https://lingua.com/spanish/reading/', type: 'web' },
        { icon: '🟢', title: 'Spanish Grammar Course', subtitle: 'Curso completo gratis · StudySpanish', url: 'https://studyspanish.com/grammar', type: 'web' },
      ],
    },
  ],

  // ---- Extra audio dialogues (section "More Dialogue") ----
  extraAudios: [
    { icon: '🍴', title: 'Food & drinks dialogues', subtitle: 'Audios extra · sección 11 del material', url: 'resources/audio/extra-food-drinks.m4a', type: 'audio', download: true },
    { icon: '🧭', title: 'Directions dialogues', subtitle: 'Audios extra · cómo dar indicaciones', url: 'resources/audio/extra-directions.m4a', type: 'audio', download: true },
    { icon: '🛍️', title: 'Shopping dialogues', subtitle: 'Audios extra · de compras', url: 'resources/audio/extra-shopping.m4a', type: 'audio', download: true },
    { icon: '🎭', title: 'Entertainment dialogues', subtitle: 'Audios extra · entretenimiento', url: 'resources/audio/extra-entertainment.m4a', type: 'audio', download: true },
    { icon: '🕐', title: 'Time dialogues', subtitle: 'Audios extra · hora y horarios', url: 'resources/audio/extra-time.m4a', type: 'audio', download: true },
  ],

  // ---- Quick reference links visible to all ----
  community: [
    {
      icon: '💬',
      title: 'WhatsApp — IFSA Spanish School',
      subtitle: 'Grupo del equipo · dudas y avisos',
      url: 'https://chat.whatsapp.com/IQFctZEzvxx44zVndhVa1s',
      type: 'whatsapp',
    },
  ],
};
