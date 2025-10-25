const zodiacSigns = [
  "Capricorn",
  "Aquarius",
  "Pisces",
  "Aries",
  "Taurus",
  "Gemini",
  "Cancer",
  "Leo",
  "Virgo",
  "Libra",
  "Scorpio",
  "Sagittarius"
];


const compliments = [
  "You radiate energy like a newborn star — unstoppable and bright.",
  "Your vibe is cosmic — you make galaxies jealous.",
  "You have the calmness of a moonlit night and the strength of a supernova.",
  "You’re like stardust — rare, timeless, and endlessly fascinating.",
  "The universe smiles whenever you do.",
  "Your energy could power an entire constellation.",
  "You have a magnetic aura — everyone gravitates toward you.",
  "You’re the supernova in someone’s dark universe.",
  "Your confidence burns brighter than a thousand suns.",
  "You bring balance to chaos like the steady orbit of a planet.",
  "You glow even when the cosmos turns dark.",
  "You’re made of the same magic as shooting stars.",
  "Your creativity flows like the Milky Way — endless and mesmerizing.",
  "You have the curiosity of an astronaut and the soul of a dreamer.",
  "Your words sparkle like starlight across the galaxy.",
  "You’re not from Earth, are you? Too radiant for this planet.",
  "Your presence feels like gravity — impossible to ignore.",
  "You make the universe look a little more beautiful every day.",
  "You shine in your own orbit — no comparison needed.",
  "You’re a rare alignment of grace, strength, and brilliance.",
  "You’re the sunrise after cosmic darkness — pure inspiration.",
  "You bring warmth even to the coldest corners of space.",
  "You’ve got the kind of glow NASA should study.",
  "You’re proof that starlight can take human form.",
  "Your soul is pure nebula — colorful, wild, and infinite.",
  "You’re the comet that breaks monotony and brings wonder.",
  "You’re born to orbit greatness — and you know it.",
  "Even black holes would pause to admire your light.",
  "You make the night sky jealous of your brilliance.",
  "You carry galaxies in your heart — limitless and kind.",
  "You’re not just a star — you’re the whole constellation."
];


const victimCompliments = [
  "You do good to everyone, but nobody does good to you.",
  "You care too deeply, and they call it weakness.",
  "You give your all, and they still say it’s not enough.",
  "You check on everyone, but no one checks on you.",
  "You heal others while quietly bleeding inside.",
  "You understand people who never try to understand you.",
  "You forgive quickly, but nobody remembers your kindness.",
  "You light up others’ paths, even when yours is dark.",
  "You stay loyal to people who forget your worth.",
  "You love endlessly, and they call you ‘too emotional.’",
  "You stay when everyone else leaves, and they still doubt you.",
  "You protect hearts that would never protect yours.",
  "You never ask for much, yet you’re always taken for granted.",
  "You give peace, but end up fighting silent battles.",
  "You’re the calm in their storm, but who calms you?",
  "You listen to others’ pain, but no one listens to yours.",
  "You bring warmth, yet they leave you out in the cold.",
  "You keep smiling so no one sees you breaking.",
  "You deserve the love you keep giving to everyone else.",
  "You carry hearts that never stayed to carry yours."
];


const recommendations = [
  "Trust your timing — the universe never rushes greatness.",
  "Start journaling your thoughts; your mind deserves to be heard.",
  "Learn to say no without guilt — your energy is sacred.",
  "Travel alone at least once; the stars guide the brave.",
  "Invest time in something creative — your soul craves expression.",
  "Let go of what you can’t control; even gravity has limits.",
  "Be kinder to yourself; healing is not linear.",
  "Start saving — your future self will thank you.",
  "Meditate under the stars; silence speaks volumes.",
  "Forgive yourself for being human — the moon waxes and wanes too.",
  "Spend more time in nature; it recalibrates your energy.",
  "Disconnect from screens and reconnect with reality once a week.",
  "Speak your truth — even if your voice shakes.",
  "Surround yourself with people who mirror your growth, not your past.",
  "Start that side project you keep dreaming about.",
  "Read one page of something inspiring every morning.",
  "Celebrate small wins; they create constellations of success.",
  "Don’t chase love — build peace, and love will find you.",
  "Be curious again; ask questions like a child of the stars.",
  "Take breaks — even comets rest between orbits.",
  "Focus on progress, not perfection; stars form from chaos.",
  "Write a letter to your future self — seal it with hope.",
  "Exercise regularly — your body is your personal spaceship.",
  "Drink more water; clarity begins within.",
  "Declutter your space — stagnant energy blocks cosmic flow.",
  "Smile more often; it shifts your entire frequency.",
  "Take responsibility, not blame — they are different energies.",
  "Dream big, but take small steps every day.",
  "Be patient — stars don’t shine immediately after creation.",
  "Believe in divine detours — sometimes rejection is protection."
];


const predictions = [
  "A long-delayed dream will start showing signs of life — keep your eyes open.",
  "Someone from your past will resurface, bringing both answers and closure.",
  "Financial stability will arrive once you start trusting your instincts over opinions.",
  "You’ll soon realize why certain doors had to close — a better one is forming.",
  "A new connection will challenge your beliefs in the best possible way.",
  "You’re entering a phase of calm after months of cosmic turbulence.",
  "An unexpected message will lead to an opportunity you didn’t see coming.",
  "The energy you’ve been giving selflessly will finally circle back multiplied.",
  "You’re about to outgrow a comfort zone you thought was permanent.",
  "A creative spark this month could turn into something long-lasting — don’t ignore it.",
  "Someone who underestimated you will soon need your guidance.",
  "Travel or movement will bring you clarity — don’t resist the call of change.",
  "Your patience will pay off; the universe was aligning the right timing all along.",
  "An old habit will try to return — this time, you’ll conquer it with ease.",
  "A moment of solitude will reveal your next big step — trust the silence.",
  "You’ll receive recognition from an unexpected source — stay humble and grateful.",
  "Love energy surrounds you — open your heart without losing your balance.",
  "A sudden decision will change your direction for the better.",
  "Your intuition will be unusually sharp — follow the quiet voice within.",
  "The next full moon brings release — let go of what’s been silently draining you."
];


const astroForm = document.querySelector('#astroForm');

astroForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const firstName = document.getElementById('firstName').value;
  const lastName = document.getElementById('lastName').value;
  const birthDay = parseInt(document.getElementById('birthDay').value);
  const birthMonth = parseInt(document.getElementById('birthMonth').value);
  const birthYear = parseInt(document.getElementById('birthYear').value);

  const res = `✨ Greetings, ${firstName}! The cosmos has aligned for you... ✨

The celestial map reveals your true sign is "${zodiacSigns[birthMonth - 1]}".

As a ${zodiacSigns[birthMonth - 1]}, your spirit shines with this innate quality:
${compliments[birthMonth - 1]}

Your birth year's energy also blesses you with:
${victimCompliments[birthYear % victimCompliments.length]}

The universe offers this guidance for your current path:
${recommendations[(birthDay * birthMonth) % recommendations.length]}

A glimpse into your future, based on your name's vibration, reveals:
${predictions[(firstName.length * lastName.length) % predictions.length]}`;

  document.getElementById('result').textContent = res;
});
