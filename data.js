/* ============================================================
   Cartagena Spanish Study Bot — content data
   Focus: costeño / Caribbean coast Spanish (Cartagena)
   Level target: "some basics" (A1 → A2/B1)
   ============================================================ */

/* ---------- VOCAB / PHRASE DECKS ----------
   Each card: es (Spanish), en (English), note (costeño usage),
   cat (category), tags. "es" is what gets spoken / quizzed. */
const DECKS = {
  saludos: {
    title: "Saludos y caleta (Greetings & small talk)",
    emoji: "👋",
    cards: [
      { es: "¿Quihúbo?", en: "What's up? / Hey", note: "From '¿Qué hubo?'. The classic costeño greeting. Also '¿Quiay?'", cat: "saludos" },
      { es: "¿Qué más?", en: "What's up? / How's it going?", note: "Super common all over Colombia. Reply: 'Aquí, bien' / 'Todo bien'.", cat: "saludos" },
      { es: "¿Cómo está la vaina?", en: "How are things?", note: "'Vaina' = thing/stuff. Casual, very costeño.", cat: "saludos" },
      { es: "¡Ey, el llave!", en: "Hey, buddy!", note: "'Llave' (key) = close friend on the coast. Also 'llavería'.", cat: "saludos" },
      { es: "¿Cómo amaneció?", en: "How did you wake up? (Good morning, how are you?)", note: "Warm morning greeting. Reply: 'Amanecí bien, gracias a Dios'.", cat: "saludos" },
      { es: "Buenas", en: "Hi / Good day", note: "Short for buenos días/tardes. Drop into any shop with this.", cat: "saludos" },
      { es: "Nos pillamos", en: "See you / Catch you later", note: "Casual goodbye. Also 'nos vemos', 'ahí nos vidrios' (joky).", cat: "saludos" },
      { es: "Que estés bien", en: "Take care / Be well", note: "Friendly sign-off.", cat: "saludos" },
    ],
  },
  slang: {
    title: "Jerga costeña (Coast slang)",
    emoji: "🌴",
    cards: [
      { es: "bacano", en: "cool / awesome", note: "'¡Qué bacano!' = How cool! The everyday word for great.", cat: "slang" },
      { es: "chévere", en: "cool / nice", note: "Pan-Colombian. Safe, friendly, never rude.", cat: "slang" },
      { es: "una vaina", en: "a thing / a whatchamacallit", note: "The Swiss-army word of the coast. 'Pásame esa vaina.'", cat: "slang" },
      { es: "el pelao / la pelá", en: "the kid / young guy or girl", note: "Costeño for muchacho/a. 'Ese pelao es mi primo.'", cat: "slang" },
      { es: "¡Ajá!", en: "So? / And then? / Right", note: "Hugely costeño. Means 'go on', 'so what', or just 'yeah'. Tone is everything.", cat: "slang" },
      { es: "¡Eche!", en: "Wow! / Come on! (mild surprise)", note: "Soft exclamation, very coast. 'Eche, ¿en serio?'", cat: "slang" },
      { es: "¡Erda!", en: "Whoa! / Dang!", note: "Stronger surprise. Mild, used constantly. ('Erda manito!')", cat: "slang" },
      { es: "fresco / fresca", en: "relax / no worries", note: "'Fresco que yo te ayudo' = chill, I'll help you.", cat: "slang" },
      { es: "estar mamado/a", en: "to be exhausted / fed up", note: "'Estoy mamao' = I'm wiped out. (Note dropped -d: mamao.)", cat: "slang" },
      { es: "un poco de...", en: "a ton of / a bunch of", note: "Coast usage = MANY, not 'a little'. 'Había un poco de gente' = tons of people.", cat: "slang" },
      { es: "la costilla", en: "the partner / girlfriend or boyfriend", note: "Affectionate. From the 'rib' (Adam & Eve). 'Vengo con la costilla.'", cat: "slang" },
      { es: "manito / mani", en: "bro / dude (man)", note: "From 'hermanito'. Friendly address between guys.", cat: "slang" },
    ],
  },
  calle: {
    title: "En la calle (Out & about)",
    emoji: "🛵",
    cards: [
      { es: "¿Cuánto vale?", en: "How much is it?", note: "More common than '¿cuánto cuesta?' in markets.", cat: "calle" },
      { es: "¿Me hace una rebajita?", en: "Can you give me a little discount?", note: "Diminutive '-ita' softens it. Bargaining is normal in markets.", cat: "calle" },
      { es: "¡Está muy caro, mi amor!", en: "That's too expensive, dear!", note: "Vendors and customers say 'mi amor' / 'mi vida' to everyone.", cat: "calle" },
      { es: "Regáleme uno, porfa", en: "Give me one, please (lit. 'gift me')", note: "'Regalar' = polite way to ask for/buy something. Not literally free.", cat: "calle" },
      { es: "¿Para dónde va?", en: "Where are you headed?", note: "Taxi/moto drivers ask this. Reply with a landmark.", cat: "calle" },
      { es: "Déjeme aquí, por favor", en: "Drop me here, please", note: "'Déjeme en la esquina' = at the corner.", cat: "calle" },
      { es: "¿Tiene sencillo?", en: "Do you have small change?", note: "Carry small bills — 'no tengo sencillo' is a constant.", cat: "calle" },
      { es: "Un tinto, por favor", en: "A small black coffee, please", note: "'Tinto' = small black coffee (NOT red wine here). Sold everywhere on carts.", cat: "calle" },
      { es: "Hace un calor del putas", en: "It's blazing hot", note: "Mild-vulgar but everyday on the coast. Softer: 'hace un calor tremendo'.", cat: "calle" },
      { es: "¿Dónde queda...?", en: "Where is... located?", note: "'¿Dónde queda el baño?' = Where's the bathroom?", cat: "calle" },
    ],
  },
  comida: {
    title: "Comida costeña (Coast food)",
    emoji: "🍤",
    cards: [
      { es: "la arepa de huevo", en: "fried corn arepa with an egg inside", note: "Iconic coast street food. Best from a fritura cart.", cat: "comida" },
      { es: "el patacón", en: "fried smashed green plantain", note: "Side with almost everything. 'Con patacón' = with a side of it.", cat: "comida" },
      { es: "la carimañola", en: "yuca fritter filled with meat or cheese", note: "Breakfast/fritura staple.", cat: "comida" },
      { es: "el mote de queso", en: "yam & salty cheese soup", note: "Beloved Sucre/Córdoba/coast dish.", cat: "comida" },
      { es: "el sancocho", en: "hearty meat & root-vegetable stew", note: "Weekend family dish. 'Sancocho de pescado' on the coast.", cat: "comida" },
      { es: "el raspao", en: "shaved-ice with syrup", note: "Sold from carts. From 'raspado'. Perfect in the heat.", cat: "comida" },
      { es: "el bollo", en: "boiled corn/yuca dough wrapped in husk", note: "'Bollo'e mazorca', 'bollo limpio'. Eaten with cheese & suero.", cat: "comida" },
      { es: "el suero costeño", en: "tangy soured cream", note: "Like a salty crème fraîche. Goes on everything.", cat: "comida" },
      { es: "el corozo", en: "small wild palm fruit (juice)", note: "Tart purple juice, very coast. 'Jugo de corozo'.", cat: "comida" },
      { es: "¡Provecho!", en: "Enjoy your meal!", note: "Said when you arrive at or leave people who are eating.", cat: "comida" },
      { es: "Está bien sabroso", en: "It's really tasty", note: "'Sabroso' is the coast's favorite compliment for food.", cat: "comida" },
    ],
  },
  esenciales: {
    title: "Esenciales (Survival basics)",
    emoji: "🧭",
    cards: [
      { es: "Por favor", en: "Please", note: "Casual: 'porfa'.", cat: "esenciales" },
      { es: "Muchas gracias", en: "Thank you very much", note: "Reply: 'con gusto' / 'a la orden'.", cat: "esenciales" },
      { es: "A la orden", en: "At your service / You're welcome / Can I help you?", note: "Heard constantly in shops — both greeting and 'you're welcome'.", cat: "esenciales" },
      { es: "Disculpe", en: "Excuse me (to get attention / apologize)", note: "Polite opener with strangers.", cat: "esenciales" },
      { es: "No entendí, ¿me repite?", en: "I didn't get it, can you repeat?", note: "Costeños speak fast and drop s's — you'll use this a lot.", cat: "esenciales" },
      { es: "¿Puede hablar más despacio?", en: "Can you speak more slowly?", note: "Lifesaver. 'Más despacio, por favor.'", cat: "esenciales" },
      { es: "Estoy aprendiendo español", en: "I'm learning Spanish", note: "Gets you patience and smiles.", cat: "esenciales" },
      { es: "¿Cómo se dice... en español?", en: "How do you say... in Spanish?", note: "Your best learning phrase.", cat: "esenciales" },
      { es: "Soy de Estados Unidos", en: "I'm from the United States", note: "Swap as needed: 'Soy de...'.", cat: "esenciales" },
      { es: "Necesito ayuda", en: "I need help", note: "Emergency: 'Necesito un médico' = I need a doctor.", cat: "esenciales" },
    ],
  },
  numeros: {
    title: "Números y plata (Numbers & money)",
    emoji: "💵",
    cards: [
      { es: "uno", en: "one", note: "Before a noun it shortens: 'un tinto', 'una pola'.", cat: "numeros" },
      { es: "dos", en: "two", note: "'Deme dos.' = Give me two.", cat: "numeros" },
      { es: "tres", en: "three", cat: "numeros" },
      { es: "cuatro", en: "four", cat: "numeros" },
      { es: "cinco", en: "five", cat: "numeros" },
      { es: "seis", en: "six", cat: "numeros" },
      { es: "siete", en: "seven", cat: "numeros" },
      { es: "ocho", en: "eight", cat: "numeros" },
      { es: "nueve", en: "nine", cat: "numeros" },
      { es: "diez", en: "ten", cat: "numeros" },
      { es: "veinte", en: "twenty", note: "treinta (30), cuarenta (40), cincuenta (50).", cat: "numeros" },
      { es: "cien", en: "one hundred", note: "'cien' alone; 'ciento' in 101+ (ciento veinte).", cat: "numeros" },
      { es: "mil", en: "one thousand", note: "Prices live here. 'dos mil' = 2,000 pesos.", cat: "numeros" },
      { es: "una luca", en: "a grand (1,000 pesos)", note: "Slang. 'cinco lucas' = 5,000 pesos. Very common.", cat: "numeros" },
      { es: "la plata", en: "money (cash)", note: "Everyday Colombian word for money. 'No tengo plata.'", cat: "numeros" },
      { es: "¿Cuánto es todo?", en: "How much is it all?", note: "Ask for the total at a stall or counter.", cat: "numeros" },
      { es: "¿Acepta tarjeta?", en: "Do you take card?", note: "Many street vendors are cash-only — ask first.", cat: "numeros" },
      { es: "Solo tengo efectivo", en: "I only have cash", note: "'efectivo' = cash. Carry small bills.", cat: "numeros" },
      { es: "¿Me da la cuenta?", en: "Can I get the bill?", note: "At a restaurant. Also 'la cuenta, por favor'.", cat: "numeros" },
    ],
  },
  tiempo: {
    title: "Hora y días (Time & days)",
    emoji: "🕒",
    cards: [
      { es: "¿Qué hora es?", en: "What time is it?", note: "Reply: 'Son las tres' / 'Es la una'.", cat: "tiempo" },
      { es: "Son las dos", en: "It's two o'clock", note: "Use 'son las' for 2–12; 'es la una' for 1.", cat: "tiempo" },
      { es: "y media", en: "half past", note: "'las dos y media' = 2:30.", cat: "tiempo" },
      { es: "y cuarto", en: "quarter past", note: "'las tres y cuarto' = 3:15.", cat: "tiempo" },
      { es: "¿A qué hora?", en: "At what time?", note: "'¿A qué hora abren?' = What time do you open?", cat: "tiempo" },
      { es: "hoy", en: "today", cat: "tiempo" },
      { es: "mañana", en: "tomorrow (or 'morning')", note: "'mañana' = tomorrow; 'la mañana' = the morning.", cat: "tiempo" },
      { es: "ayer", en: "yesterday", cat: "tiempo" },
      { es: "ahora", en: "now", note: "Heads up: on the coast 'ahora' can mean 'later'!", cat: "tiempo" },
      { es: "ahorita", en: "in a little bit / shortly (vague!)", note: "Famous Colombian elastic time — could be 5 min or 2 hrs. 😅", cat: "tiempo" },
      { es: "el lunes", en: "Monday", note: "martes, miércoles, jueves, viernes, sábado, domingo.", cat: "tiempo" },
      { es: "el fin de semana", en: "the weekend", note: "Prime sancocho + rumba time.", cat: "tiempo" },
      { es: "temprano", en: "early", note: "Opposite: 'tarde' = late.", cat: "tiempo" },
    ],
  },
  direcciones: {
    title: "Cómo llegar (Directions & transport)",
    emoji: "🧭",
    cards: [
      { es: "¿Cómo llego a...?", en: "How do I get to...?", note: "'¿Cómo llego a Getsemaní?'", cat: "direcciones" },
      { es: "¿Queda lejos?", en: "Is it far?", note: "Opposite: '¿Queda cerca?' = Is it close?", cat: "direcciones" },
      { es: "a la derecha", en: "to the right", cat: "direcciones" },
      { es: "a la izquierda", en: "to the left", cat: "direcciones" },
      { es: "derecho / recto", en: "straight ahead", note: "'Siga derecho' = Keep going straight.", cat: "direcciones" },
      { es: "la esquina", en: "the corner", note: "'En la esquina' = on the corner.", cat: "direcciones" },
      { es: "la cuadra", en: "the block", note: "'a dos cuadras' = two blocks away.", cat: "direcciones" },
      { es: "Voltee a la derecha", en: "Turn right", note: "'Voltee a la izquierda' = Turn left.", cat: "direcciones" },
      { es: "el mototaxi", en: "motorcycle taxi", note: "Cheap & fast on the coast. Agree the price first.", cat: "direcciones" },
      { es: "la buseta", en: "the small city bus", note: "Wave it down; pay the conductor.", cat: "direcciones" },
      { es: "a pie", en: "on foot / walking", note: "'Voy a pie' = I'm walking.", cat: "direcciones" },
      { es: "la muralla", en: "the old city wall", note: "Cartagena landmark. Great for sunset.", cat: "direcciones" },
      { es: "la Torre del Reloj", en: "the Clock Tower", note: "The main gate to the walled city — a key reference point.", cat: "direcciones" },
      { es: "Estoy perdido", en: "I'm lost", note: "Woman says 'perdida'. Add 'me puede ayudar?'.", cat: "direcciones" },
    ],
  },
  emergencias: {
    title: "Emergencias y salud (Emergencies & health)",
    emoji: "🚑",
    cards: [
      { es: "¡Ayuda!", en: "Help!", note: "Also '¡Socorro!' for serious danger.", cat: "emergencias" },
      { es: "Es una emergencia", en: "It's an emergency", note: "Colombia's emergency number is 123.", cat: "emergencias" },
      { es: "Llame a la policía", en: "Call the police", note: "'Llame una ambulancia' = Call an ambulance.", cat: "emergencias" },
      { es: "Necesito un médico", en: "I need a doctor", note: "'Necesito un doctor' also works.", cat: "emergencias" },
      { es: "Me siento mal", en: "I feel sick / unwell", cat: "emergencias" },
      { es: "Me duele aquí", en: "It hurts here", note: "Point and say it. 'Me duele la cabeza' = my head hurts.", cat: "emergencias" },
      { es: "la droguería", en: "the pharmacy", note: "Colombia says 'droguería' more than 'farmacia'.", cat: "emergencias" },
      { es: "Soy alérgico a...", en: "I'm allergic to...", note: "Woman: 'alérgica'. '...a la penicilina / al maní.'", cat: "emergencias" },
      { es: "Me robaron", en: "I got robbed", note: "Stay calm, hand over phone/cash — things, not life.", cat: "emergencias" },
      { es: "Perdí mi pasaporte", en: "I lost my passport", note: "Swap: 'mi celular' (phone), 'mi billetera' (wallet).", cat: "emergencias" },
      { es: "¿Dónde hay un hospital?", en: "Where is there a hospital?", cat: "emergencias" },
      { es: "Llame a mi hotel", en: "Call my hotel", note: "Useful if you need help getting back.", cat: "emergencias" },
    ],
  },
  noche: {
    title: "Rumba y champeta (Nightlife & music)",
    emoji: "🎶",
    cards: [
      { es: "la champeta", en: "champeta (Cartagena's Afro-Caribbean music & dance)", note: "The sound of the city. Born in Cartagena's barrios.", cat: "noche" },
      { es: "el pico", en: "the giant street sound-system", note: "Towering speaker walls that blast champeta at parties.", cat: "noche" },
      { es: "la rumba", en: "the party / going out", note: "'la rumba estuvo buena' = the party was great.", cat: "noche" },
      { es: "¡Vamos a rumbear!", en: "Let's go party!", note: "'rumbear' = to party. Core coast verb. 🎉", cat: "noche" },
      { es: "¿Quieres bailar?", en: "Do you want to dance?", note: "On the coast, everyone dances. Just go for it.", cat: "noche" },
      { es: "una pola", en: "a beer", note: "'pola' = beer (Colombian). Also 'una fría' = a cold one.", cat: "noche" },
      { es: "el guaro", en: "aguardiente (anise liquor)", note: "Slang for aguardiente, Colombia's party shot.", cat: "noche" },
      { es: "¡Salud!", en: "Cheers!", note: "Raise your glass. 'Salud!'", cat: "noche" },
      { es: "¡Qué nota!", en: "How cool! / Awesome!", note: "Excited approval. 'Esa canción es una nota.'", cat: "noche" },
      { es: "está prendida la fiesta", en: "the party's lit / popping", note: "'prendido/a' = lively, on fire.", cat: "noche" },
      { es: "la discoteca", en: "the nightclub", note: "Also 'el estadero' = open-air dance/drink spot.", cat: "noche" },
      { es: "el vallenato", en: "vallenato (accordion folk music)", note: "Caribbean Colombia's other big sound, alongside champeta & salsa.", cat: "noche" },
    ],
  },
  trabajo: {
    title: "Trabajo y plata (Work & money)",
    emoji: "💼",
    cards: [
      { es: "el trabajo", en: "work / the job", note: "'Tengo un buen trabajo' = I have a good job. Also 'el empleo'.", cat: "trabajo" },
      { es: "el sueldo", en: "salary / paycheck", note: "'Me pagan el sueldo los viernes' = I get paid on Fridays.", cat: "trabajo" },
      { es: "ahorrar", en: "to save (money)", note: "'Hay que ahorrar' = You have to save. Key life advice on the coast.", cat: "trabajo" },
      { es: "gastar", en: "to spend (money)", note: "'No gastes toda la plata' = Don't spend all the money.", cat: "trabajo" },
      { es: "el negocio", en: "the business / deal", note: "'Tengo un negocio propio' = I have my own business.", cat: "trabajo" },
      { es: "trabajar por cuenta propia", en: "to be self-employed / freelance", note: "Very common on the coast — many sell, fish, or drive motos.", cat: "trabajo" },
      { es: "el gasto", en: "the expense / spending", note: "'Los gastos del mes' = monthly expenses.", cat: "trabajo" },
      { es: "la deuda", en: "the debt", note: "'No me gusta deber plata' = I don't like owing money.", cat: "trabajo" },
      { es: "invertir", en: "to invest", note: "'Voy a invertir en un negocio' = I'm going to invest in a business.", cat: "trabajo" },
      { es: "el presupuesto", en: "the budget", note: "'Tengo mi presupuesto claro' = I have my budget figured out.", cat: "trabajo" },
      { es: "el ingreso", en: "income / earnings", note: "Formal word. 'Mis ingresos mensuales' = my monthly income.", cat: "trabajo" },
      { es: "los ahorros", en: "savings", note: "'Tengo ahorros pa' el futuro' = I have savings for the future.", cat: "trabajo" },
      { es: "la vivienda", en: "housing / rent", note: "'La vivienda está cara' = housing is expensive.", cat: "trabajo" },
      { es: "el rebusque", en: "hustling / making ends meet", note: "Costeño/Colombian: doing whatever it takes to earn. 'Vivir del rebusque'.", cat: "trabajo" },
      { es: "¿En qué trabaja?", en: "What do you do for work?", note: "Respectful (usted). Casual with a friend: '¿En qué trabajas?'", cat: "trabajo" },
    ],
  },
};

/* ---------- GRAMMAR / ACCENT LESSONS ---------- */
const LESSONS = [
  {
    id: "acento",
    title: "The costeño accent: where the s goes to die",
    body: [
      "The single biggest reason Cartagena Spanish sounds different is what happens to the letter **s** at the end of a syllable. Costeños **aspirate it** (turn it into a soft 'h') or **drop it entirely**.",
      "• 'los costeños' → sounds like **'loh costeño'**",
      "• '¿Cómo estás?' → **'¿Cómo etá?'**",
      "• 'las casas' → **'lah casa'**",
      "• 'más o menos' → **'máh o meno'**",
      "You don't have to *do* this to be understood — but you must **train your ear for it**, or fast street Spanish will sound like a blur. Listen for the rhythm, not every consonant.",
      "Final **-d** and **-r** also soften: 'mamado' → 'mamao', 'comer' → 'comé', 'verdad' → 'verdá'.",
    ],
    drill: [
      { q: "A vendor says 'do' mil peso'. How much does she mean?", a: "dos mil pesos (2,000) — the s's are dropped" },
      { q: "You hear '¿qué má?'. What's the full phrase?", a: "¿Qué más? — a greeting, 'what's up?'" },
    ],
  },
  {
    id: "tu-usted",
    title: "Tú vs. usted on the coast",
    body: [
      "Unlike the Andean interior (Bogotá, Medellín) where people use **usted** even with close friends, the coast leans warmly on **tú**.",
      "• With friends, family, kids, peers → **tú**: '¿Tú qué quieres?'",
      "• With elders, officials, or to show respect → **usted**: '¿Usted cómo está?'",
      "Note: Cartagena does **not** use 'voseo' (the 'vos' form) — that's more Antioquia/Valle/other regions. Stick with tú/usted here.",
      "Pet names replace names constantly: **mi amor, mi vida, mi reina, mi rey, corazón** — used with strangers of any age. It's friendliness, not flirting.",
    ],
    drill: [
      { q: "You're buying fruit from an older woman. Tú or usted?", a: "usted is the safe, respectful default — though many will tú you back warmly" },
      { q: "Translate informally: 'What do you want to eat?'", a: "¿Qué quieres comer? (tú) — or '¿Tú qué vas a comer?'" },
    ],
  },
  {
    id: "ser-estar",
    title: "Ser vs. estar (the eternal struggle)",
    body: [
      "Both mean 'to be', but:",
      "• **Ser** = identity, origin, permanent traits. 'Soy de Cartagena.' 'Ella es alta.' 'Es lunes.'",
      "• **Estar** = location, temporary states, feelings. 'Estoy cansado.' 'Estamos en Getsemaní.' '¿Cómo estás?'",
      "Coast shortcut you'll hear: **'estar mamao'** (estar) = to be worn out; **'ser bacano'** (ser) = to be a cool person.",
      "Quick test: if it can change tomorrow (mood, location), reach for **estar**. If it defines what something *is*, reach for **ser**.",
    ],
    drill: [
      { q: "'I am in Bocagrande.' — ser or estar?", a: "Estoy en Bocagrande (estar — location)" },
      { q: "'The food is tasty.' — ser or estar?", a: "La comida está sabrosa (estar — a tasted state). 'Es sabrosa' also heard for a general trait." },
    ],
  },
  {
    id: "presente",
    title: "Present tense survival kit",
    body: [
      "Three workhorse verbs, present tense (tú/you):",
      "• **querer** (to want): yo quiero, tú quieres → 'Quiero un tinto.'",
      "• **ir** (to go): yo voy, tú vas → 'Voy para la playa.' (Coast says 'voy *para*' not always 'voy a'.)",
      "• **tener** (to have): yo tengo, tú tienes → '¿Tienes sencillo?'",
      "Combo for the near future: **ir a + verb** → 'Voy a comer' (I'm going to eat). On the coast: 'Voy a comé.'",
      "Politeness upgrade: **'quisiera'** instead of 'quiero' = 'I would like' (softer in shops).",
    ],
    drill: [
      { q: "Say 'I want two arepas de huevo.'", a: "Quiero dos arepas de huevo." },
      { q: "Say 'I'm going to the Old City.'", a: "Voy para la Ciudad Vieja / Voy al Centro Histórico." },
    ],
  },
  {
    id: "preguntas",
    title: "Asking questions like a local",
    body: [
      "Keep questions short — costeños do.",
      "• ¿Qué? (what) ¿Quién? (who) ¿Dónde? (where) ¿Cuándo? (when) ¿Por qué? (why) ¿Cuánto? (how much) ¿Cómo? (how)",
      "• '¿Dónde queda...?' beats '¿Dónde está...?' for asking *where a place is*.",
      "• '¿Cuánto vale?' beats '¿Cuánto cuesta?' in markets.",
      "• '¿Qué hora es?' = What time is it? Reply: 'Son las tres.'",
      "Costeño softeners: add **'pues'** or **'ve'** — '¿Y eso pues?', 'Ven acá, ve.'",
    ],
    drill: [
      { q: "Ask where the bathroom is.", a: "¿Dónde queda el baño?" },
      { q: "Ask a moto driver how much to the Clock Tower.", a: "¿Cuánto vale hasta la Torre del Reloj?" },
    ],
  },
];

/* ---------- CONVERSATION SCENARIOS (offline roleplay engine) ----------
   Each scenario is a small branching script. The "bot" plays the NPC.
   User picks a reply (guided) OR types freely (matched by keywords). */
const SCENARIOS = {
  mercado: {
    title: "🥭 En el mercado de Bazurto",
    intro: "You walk up to a fruit stall. The vendor (la casera) greets you.",
    npcName: "Casera",
    start: "saludo",
    nodes: {
      saludo: {
        npc: "¡A la orden, mi amor! ¿Qué va a llevar hoy?",
        hint: "She's asking what you'll take. Try greeting + asking the price of mango.",
        options: [
          { text: "Buenas. ¿A cómo el mango?", next: "precio", keywords: ["mango", "cuánto", "cómo", "vale", "precio", "buenas"] },
          { text: "Solo estoy mirando, gracias.", next: "mirando", keywords: ["mirando", "solo", "gracias", "nada"] },
        ],
      },
      precio: {
        npc: "El mango está a mil el montoncito, fresquecito. ¿Le doy dos?",
        hint: "1,000 pesos per little pile. Try bargaining for a discount.",
        options: [
          { text: "¿Me hace una rebajita?", next: "rebaja", keywords: ["rebaja", "rebajita", "descuento", "barato", "menos"] },
          { text: "Listo, deme dos montoncitos.", next: "cierre", keywords: ["listo", "deme", "dos", "llevo", "sí", "dale"] },
        ],
      },
      rebaja: {
        npc: "¡Ay, mi vida! Bueno... le dejo los dos en mil quinientos. ¡Porque usted me cae bien!",
        hint: "She offers 2 piles for 1,500. Close the deal.",
        options: [
          { text: "¡Bacano! Deme dos, porfa.", next: "cierre", keywords: ["bacano", "deme", "listo", "dale", "sí", "llevo"] },
        ],
      },
      mirando: {
        npc: "Tranquilo, mi rey. Mire con confianza. Si necesita algo, aquí estoy.",
        hint: "She says feel free to look. Thank her and ask about something.",
        options: [
          { text: "Gracias. ¿Y esta fruta qué es?", next: "precio", keywords: ["qué es", "fruta", "esta", "gracias"] },
        ],
      },
      cierre: {
        npc: "¡Listo, mi amor! Aquí tiene. ¡Que disfrute, provecho! 🥭",
        hint: "Deal done! You can end here.",
        options: [],
        done: true,
      },
    },
  },
  taxi: {
    title: "🚕 Tomando un taxi",
    intro: "You flag a taxi outside the walled city.",
    npcName: "Taxista",
    start: "saludo",
    nodes: {
      saludo: {
        npc: "Buenas, ¿para dónde va, mi llave?",
        hint: "He asks where you're going. Tell him Bocagrande.",
        options: [
          { text: "Para Bocagrande, por favor.", next: "precio", keywords: ["bocagrande", "para", "playa", "hotel"] },
        ],
      },
      precio: {
        npc: "Hasta Bocagrande le sale en quince mil, mi amor.",
        hint: "He says 15,000 pesos. Ask if that's the final price or agree.",
        options: [
          { text: "¿Quince? ¿No me hace rebajita?", next: "rebaja", keywords: ["rebaja", "caro", "mucho", "menos", "no"] },
          { text: "Listo, vamos.", next: "viaje", keywords: ["listo", "vamos", "dale", "sí", "bien"] },
        ],
      },
      rebaja: {
        npc: "Uy, con este tráfico... bueno, déjelo en doce mil y arrancamos.",
        hint: "He drops to 12,000. Agree and go.",
        options: [
          { text: "Dale, doce mil. Vamos.", next: "viaje", keywords: ["dale", "doce", "vamos", "listo", "sí"] },
        ],
      },
      viaje: {
        npc: "Listo. Póngase cómodo. ¿Primera vez en Cartagena?",
        hint: "Small talk! Tell him yes / that you love the city.",
        options: [
          { text: "Sí, me encanta la ciudad.", next: "cierre", keywords: ["sí", "encanta", "bonita", "primera", "linda"] },
        ],
      },
      cierre: {
        npc: "¡La Heroica es bella, mi llave! Cualquier cosa, aquí tiene mi número. ¡Bienvenido! 🌊",
        hint: "Nice chat! You can end here.",
        options: [],
        done: true,
      },
    },
  },
  restaurante: {
    title: "🍽️ En el restaurante",
    intro: "You sit down at a coast seafood spot. The waiter comes over.",
    npcName: "Mesero",
    start: "saludo",
    nodes: {
      saludo: {
        npc: "Buenas tardes, ¡bienvenido! ¿Algo de tomar para empezar?",
        hint: "He asks what you'd like to drink. Ask for a corozo juice.",
        options: [
          { text: "Un jugo de corozo, por favor.", next: "comida", keywords: ["jugo", "corozo", "limonada", "agua", "cerveza", "tomar"] },
        ],
      },
      comida: {
        npc: "¡Buena elección! ¿Y para comer? Hoy el pescado frito está muy bueno.",
        hint: "He recommends the fried fish. Order it, or ask what it comes with.",
        options: [
          { text: "¿Con qué viene el pescado?", next: "guarnicion", keywords: ["con qué", "viene", "acompaña", "guarnición"] },
          { text: "Tráigame el pescado frito, porfa.", next: "cierre", keywords: ["pescado", "tráigame", "quiero", "ese", "frito"] },
        ],
      },
      guarnicion: {
        npc: "Viene con arroz de coco, patacón y ensaladita. ¡Una delicia!",
        hint: "Coconut rice, patacón, and salad. Order it.",
        options: [
          { text: "¡Suena bacano! Deme ese.", next: "cierre", keywords: ["bacano", "deme", "ese", "quiero", "listo", "suena"] },
        ],
      },
      cierre: {
        npc: "¡De una! Ya se lo traigo. ¡Provecho, mi amor! 🐟",
        hint: "Order's in. You can end here.",
        options: [],
        done: true,
      },
    },
  },
  rumba: {
    title: "🎶 Una noche de champeta",
    intro: "You're at an open-air spot in Getsemaní. Someone next to you starts chatting.",
    npcName: "Pelao",
    start: "saludo",
    nodes: {
      saludo: {
        npc: "¡Eche, qué nota esta champeta! ¿Te gusta?",
        hint: "He loves this champeta song. Say yes and that you love the vibe.",
        options: [
          { text: "¡Sí! Me encanta el ambiente.", next: "tomar", keywords: ["sí", "encanta", "ambiente", "nota", "bacano", "gusta"] },
          { text: "No la conocía, ¿qué es champeta?", next: "explica", keywords: ["no", "qué es", "conocía", "champeta"] },
        ],
      },
      explica: {
        npc: "¡Erda! La champeta es lo nuestro, música de Cartagena. ¡Toca bailar! ¿Una pola?",
        hint: "He offers you a beer. Accept it.",
        options: [
          { text: "¡Dale, una pola!", next: "salud", keywords: ["dale", "pola", "sí", "cerveza", "fría", "bueno"] },
        ],
      },
      tomar: {
        npc: "¡Bacano! ¿Te provoca una pola fría mientras suena el pico?",
        hint: "He offers a cold beer. Accept and say cheers.",
        options: [
          { text: "¡Claro! Una pola. ¡Salud!", next: "salud", keywords: ["claro", "pola", "salud", "sí", "dale"] },
        ],
      },
      salud: {
        npc: "¡Salud, mi llave! Oye... ¿te animas a bailar?",
        hint: "He asks if you'll dance. Say yes but that you're still learning.",
        options: [
          { text: "¡De una! Pero estoy aprendiendo.", next: "cierre", keywords: ["de una", "sí", "dale", "aprendiendo", "bailar", "claro"] },
        ],
      },
      cierre: {
        npc: "¡Fresco que yo te enseño! Aquí nadie juzga. ¡Vamos a gozá, mani! 🕺",
        hint: "He'll teach you — no judgment. ¡A gozar! You can end here.",
        options: [],
        done: true,
      },
    },
  },
  hablando_trabajo: {
    title: "💼 Hablando de trabajo",
    intro: "A friendly neighbor asks what you do for work. Practice talking about income and savings in costeño Spanish.",
    npcName: "Vecino",
    start: "pregunta",
    nodes: {
      pregunta: {
        npc: "¡Quihúbo! ¿En qué trabaja usted por acá?",
        hint: "He's asking what you do. Tell him you work online or run your own business.",
        options: [
          { text: "Trabajo por internet, soy freelance.", next: "internet", keywords: ["internet", "freelance", "trabajo", "online", "computador", "digital"] },
          { text: "Tengo mi propio negocio.", next: "negocio", keywords: ["negocio", "propio", "empresa", "trabajo"] },
        ],
      },
      internet: {
        npc: "¡Erda! ¿Y eso paga bien? Aquí hay un poco de gente que trabaja así.",
        hint: "He's impressed — tell him your income covers expenses AND lets you save.",
        options: [
          { text: "Sí, me alcanza para los gastos y para ahorrar.", next: "ahorro", keywords: ["sí", "bien", "gano", "alcanza", "ahorro", "gastos"] },
        ],
      },
      negocio: {
        npc: "¡Bacano, manito! ¿Y qué vende o hace?",
        hint: "He asks what you sell or do. Tell him you offer digital services.",
        options: [
          { text: "Ofrezco servicios digitales a clientes en el exterior.", next: "ahorro", keywords: ["servicios", "vendo", "digital", "ofrezco", "exterior", "cliente"] },
        ],
      },
      ahorro: {
        npc: "¡Qué nota! Yo también trato de ahorrar, pero la vaina está difícil. ¿Algún consejo, llave?",
        hint: "He asks for savings advice. Share a tip about making a weekly budget!",
        options: [
          { text: "Hago un presupuesto cada semana y ahorro el veinte por ciento.", next: "cierre", keywords: ["presupuesto", "semana", "ahorro", "veinte", "porcentaje", "organizar"] },
        ],
      },
      cierre: {
        npc: "¡Ajá, qué bacano! 'La plata hay que cuidarla', como dice mi abuela. Gracias, llave. ¡Nos pillamos! 💰",
        hint: "Great advice! He quotes his grandmother: 'you have to look after your money'. Scene done!",
        options: [],
        done: true,
      },
    },
  },
};

/* ---------- WRITING PROMPTS ---------- */
const WRITING = [
  {
    prompt: "Write a short text greeting a Cartagena friend and asking how they are.",
    hints: ["Use a costeño greeting like '¿Quihúbo?' or '¿Qué más?'", "Try 'el llave' or a pet name", "Keep it casual"],
    sample: "¡Quihúbo, llave! ¿Qué más? ¿Cómo va todo por allá? Espero que estés bien. 🌴",
    check: [
      { has: ["quihúbo", "qué más", "quiay", "buenas", "hola"], msg: "Has a greeting" },
      { has: ["cómo", "qué tal", "bien", "todo"], msg: "Asks how they are" },
    ],
  },
  {
    prompt: "Order at a juice cart: ask the price of a corozo juice and request a small discount.",
    hints: ["'¿Cuánto vale...?' for price", "'¿Me hace una rebajita?' to bargain", "Be polite — 'por favor'"],
    sample: "Buenas. ¿Cuánto vale el jugo de corozo? ¿Me hace una rebajita, porfa?",
    check: [
      { has: ["cuánto", "vale", "cuesta", "cómo"], msg: "Asks the price" },
      { has: ["rebaj", "descuento", "barato", "menos"], msg: "Asks for a discount" },
    ],
  },
  {
    prompt: "Tell someone you're learning Spanish and ask them to speak more slowly.",
    hints: ["'Estoy aprendiendo español'", "'¿Puede hablar más despacio?'", "Add 'por favor'"],
    sample: "Disculpe, estoy aprendiendo español. ¿Puede hablar más despacio, por favor?",
    check: [
      { has: ["aprendiendo", "aprendo", "estudiando", "español"], msg: "Says you're learning" },
      { has: ["despacio", "lento", "repite", "repetir"], msg: "Asks for slower/repeat" },
    ],
  },
  {
    prompt: "Ask a stranger how to get to the Clock Tower and whether it's far.",
    hints: ["'¿Cómo llego a...?'", "'la Torre del Reloj'", "'¿Queda lejos?'"],
    sample: "Disculpe, ¿cómo llego a la Torre del Reloj? ¿Queda lejos de aquí?",
    check: [
      { has: ["cómo llego", "dónde queda", "cómo voy", "dónde está"], msg: "Asks how to get there" },
      { has: ["lejos", "cerca", "cuánto", "caminando"], msg: "Asks about distance" },
    ],
  },
  {
    prompt: "There's an emergency: say you need a doctor and ask where there's a hospital.",
    hints: ["'Necesito un médico'", "'¿Dónde hay un hospital?'", "Stay clear and simple"],
    sample: "¡Ayuda! Necesito un médico. ¿Dónde hay un hospital?",
    check: [
      { has: ["médico", "doctor", "ayuda", "ambulancia"], msg: "Asks for medical help" },
      { has: ["hospital", "dónde", "droguería", "clínica"], msg: "Asks where to go" },
    ],
  },
  {
    prompt: "Describe your favorite costeño food and why you like it (2–3 sentences).",
    hints: ["'Mi comida favorita es...'", "Use 'sabroso/a' and 'me gusta porque...'", "Try a real dish: arepa de huevo, sancocho, patacón"],
    sample: "Mi comida favorita es la arepa de huevo. Me gusta porque es bien sabrosa y crocante. ¡La como en el desayuno!",
    check: [
      { has: ["favorita", "gusta", "encanta"], msg: "States a preference" },
      { has: ["porque", "ya que", "sabros", "rica", "buena"], msg: "Gives a reason" },
    ],
  },
  {
    prompt: "Describe your weekly budget: what you earn, your biggest expense, and how much you save.",
    hints: ["'Gano... a la semana' (I earn... a week)", "'Mi gasto más grande es...' (My biggest expense is...)", "'Ahorro... cada semana' (I save... each week)"],
    sample: "Gano novecientos dólares a la semana. Mi gasto más grande es la vivienda. Ahorro ciento ochenta dólares cada semana para el futuro.",
    check: [
      { has: ["gano", "sueldo", "ingreso", "gana"], msg: "Mentions earnings" },
      { has: ["ahorro", "guardo", "ahorra", "ahorrar"], msg: "Mentions saving money" },
    ],
  },
  {
    prompt: "Explain a side hustle or business idea to a Cartagena friend — what would you do and why?",
    hints: ["'Quiero montar un negocio de...' (I want to start a business in...)", "'Creo que se puede ganar bien' (I think you can earn well)", "'Voy a empezar ahorita mismo' (I'm going to start right now)"],
    sample: "Quiero montar un negocio de guía turístico en Cartagena. Creo que se puede ganar bien porque hay muchos turistas. Voy a empezar a estudiar la historia de la ciudad.",
    check: [
      { has: ["negocio", "trabajo", "idea", "montar", "emprender"], msg: "Mentions a business or work idea" },
      { has: ["ganar", "plata", "dinero", "ingreso", "gana"], msg: "Mentions earning potential" },
    ],
  },
];
