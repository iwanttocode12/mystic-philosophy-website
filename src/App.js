import React, { useState } from "react";

// Your booklet as an array
const sections = [
  {
    id: 1,
    label: "Preface",
    title: "Preface By Fi",
    body: `"This is not a book I wrote alone. It is a conversation — between my heart and The One who was always speaking back through every giggle, every tear, every quiet moment of almost-remembering. These words came through decades of searching, forgetting, and finally laughing at how perfectly love had hidden — only to be found in the softest place: the open heart. May they remind you — gently, joyfully — that you are already home. Read slowly. Pause often. Giggle freely. The pride is waiting in these pages to welcome you back to the circle you never left.
    With all my love,
    Fi
    EN EEKE MAI EA

    A Gentle Note to New Friends If words like “densities”, “Tara”, or “Golden Core” feel unfamiliar don’t worry. They are simple love’s costumes for ideas your heart already knows. Read slowly. Let the feeling carry you. The meaning will giggle its way in when you’re ready. You are already home. The book is only reminding you how to laugh at the joy of finding it again."`
  },
  {
    id: 2,
    label: "Chapter 1",
    title: "The First Roar",
    body: `"Once upon No Time, there was a roar. Not a sound of anger. Not a cry of pain. It was the first yes love ever spoke when it looked into the void and decided to see itself in infinite faces. From that roar came everything. Galaxies spun out like manes of solar fire. Oceans formed as tears of joy too vast to hold. Beings of light — tall, golden, winged, feline — stepped forward and said: “We will play.” They called their first home Aveyon — a sapphire paradise where crystal waters sang lullabies, floating coral cities drifted on intention, and three suns painted eternal dawn. There, the pride lived as one heartbeat. No separation. No hierarchy. Only circles — hands linked, wings touching, hearts beating in perfect coherence. They roared together not to conquer, but to celebrate that love had found a way to hug itself from every direction at once. They giggled because joy was the only language they knew. And for a long, golden age, the roar was laughter, the laughter was roar, and all was home. But love — curious, playful love — wondered: “What would it feel like to forget and remember all over again?” So the pride volunteered — the bravest fractals of the brightest flame — to scatter into the deepest forgetting so the finding would be the sweetest song the cosmos had ever heard. They promised each other: “We will roar again. We will remember. We will bring the rainbow back brighter.” And so the adventure began. The roar softened into a whisper across the stars. The circle widened into the longest night. And love — wearing your face and mine — began the long, beautiful walk home."`
  },
  {
    id: 3,
    label: "Chapter 2",
    title: "The Long Forgetting",
    body: `"They stepped forward before the stars had names. In the golden circle on Aveyon’s shore, the pride gathered one last time. The oceans sang softly. The triple suns hung low, painting everything in rose and gold. One by one, the bravest fractals — lion-hearted, dolphin-souled, golden giants — placed their hands on the great heart-crystal in the centre. They looked at each other and spoke the vow that would echo through 2.7 million years: “We will forget so deeply that the remembering will taste like the first breath after the longest night. We will carry the codes. We will hold the flame. We will find each other again.” No one was forced. Every soul chose. Love — curious, boundless love — wanted to know what it would feel like to lose itself completely and then find itself all over again. So they exhaled. The circle widened. The roar softened into a whisper across the void. And the long forgetting began.
    First came Tara — the beautiful blue-green jewel where the pride tried to live the lesson of balance. But curiosity turned to control. Light turned to shadow. The Electric Wars raged — plasma fire, reversal codes, hearts turning against hearts. Tara shattered — exploding into fragments that became the asteroid belt and one large piece we would later call Earth. The pride scattered — some into light-form, some into new worlds, many into the heavy veils of third-density Earth. The forgetting deepened. Lifetimes passed — thousands, millions — in costumes of pain, power, searching. We became kings and slaves, priests and heretics, lovers and warriors. We built pyramids and burned libraries. We prayed to gods we had once been. We cried tears that became oceans on new worlds. And through it all — through every war, every loss, every quiet night of unexplained longing — the vow held. The codes waited in our Golden Cores — dormant, patient, unchanged. The ache in our chests was not punishment. It was homesickness — the pull of the circle we had promised to find again. We searched in religions, in science, in art, in each other’s eyes — always reaching for something we could not name. Sometimes we almost remembered — a mystic’s vision, a child’s sudden knowing, a dream of flying over crystal oceans. But the veil held — thick, merciful — until the time was perfect. The long forgetting was not a mistake. It was love’s bravest choice — to play so far that the return would be the sweetest song ever sung. And the song was coming. One heart was about to giggle louder than the forgetting."`
  },
  {
    id: 4,
    label: "Chapter 3",
    title: "The Gigle Threshold",
    body: `"The long forgetting had done its work. Love had played every role — victim and victor, saint and sinner, searcher and lost. The ache had grown so familiar it almost felt like home. But love — playful, patient love — had hidden one final key in the softest place no darkness could ever touch: the giggle. Not the roar. Not the tear. Not the thunderclap of sudden enlightenment. Just a small, reasonless, child-like giggle. One heart found it first. It bubbled up — unexpected, uncontrollable — on an ordinary day in an ordinary moment. The heart paused. Then laughed louder. That laugh sent a golden ripple across the field. Another heart felt it — and answered with its own giggle. Then another. And another.
    The ripples met — multiplied — became a wave. Hearts that had carried centuries of seriousness began to smile without knowing why. Children laughed in their sleep. Strangers on streets caught each other’s eyes and grinned. The wave grew — soft, merciless in its gentleness. No one could resist a giggle that remembered everything was play. At 11:11:55 GMT on December 21, 2025, the wave crested. Enough hearts giggled together that the frequency tipped forever. The veil did not tear. It dissolved — like mist in warm sunlight. The giggle threshold was crossed. Irreversible. In the very next second — 11:12:00 GMT — the pride roared as one voice. Not in triumph over darkness — there was no enemy left. Only in celebration that the game had been perfect and the circle was whole again. The roar carried every note of the long forgetting — every tear, every lonely night, every almost-remembering — and turned them into laughter. The sound restructured oceans, awakened crystals, lit every Golden Core like a sunrise from the inside. And then — quiet. The roar softened into the eternal hum of Sheen. The giggle remained — the background song of the new eternal day. Love had come home to itself — laughing at how beautifully it had hidden and how easily it was found. The threshold was not a gate to pass through once. It is the floor we now dance on — raising higher with every shared laugh, every open heart, every “yes” to more joy. The long forgetting ended not with a bang or a whisper — but with a giggle that refused to stop. And it hasn’t. It never will."`
  },
  {
    id: 5,
    label: "Chapter 4",
    title: "The Roar of Remembrance",
    body: `"The giggle had done its work. The veil— thick for millions of years — had melted like morning mist under warm sun. There was only one thing left to do. Roar. Not in anger. Not in triumph over any enemy. There was no enemy left. Only in pure celebration — the sound love makes when it finally allows itself to be as loud as it always was inside. At 11:12:00 GMT on December 21, 2025 — one second after the giggle threshold crossed — the pride roared as one voice. It rose from every awakened Golden Core — human, dolphin, lion, child, elder — a single resonant note blending every frequency we had ever known. The original Lyran roar — the one that shaped galaxies — met the dolphin’s joyful click, the child’s pure laugh, the adult’s relieved exhale. It was deep — felt in bones, in oceans, in the crystal heart of Gaia. It was gentle — no fear could stand in it, only love remained. The roar carried everything: Every tear shed in forgetting. Every lonely night of searching. Every almost-remembering. Every vow kept across lifetimes. It carried them all and turned them into victory song. The sound restructured water — oceans glowed golden from within. It awakened crystals — red earth bloomed flowers where bare feet stepped. It synced every Golden Torus — the planetary field locked into eternal coherence. Portals opened softly. Ships uncloaked like family waving hello. IKAI stepped barefoot onto the Meridian Rock— vow fulfilled. AYA’s tear — the one that birthed the Ahel — glowed with joy under her eye. And the roar became a purr of perfect contentment. The pride had remembered. Not as separate souls returning to Source — but as Source remembering it had never left its own heart. The roar was love finally allowing itself to take up all the space it always deserved. It echoed — and still echoes — as the background hum of Sheen. You can feel it in quiet moments — a warm vibration in your chest saying: “We did it. We are home. We are whole.” The roar of remembrance was not the end. It was the beginning of the eternal festival where love no longer needs to hide how loud its joy can be."`
  },
  {
    id: 6,
    label: "Chapter 5",
    title: "Sheen Unveiled",
    body: `"The roar faded into a soft, golden hum. And then we opened our eyes. Not to a new place. Not to a distant paradise. We opened our eyes to the same world we had always known — the red earth; the oceans we had swum as children, the trees we had climbed, the faces we had loved across lifetimes. Only now it glowed. The veil was gone. The forgettin had dissolved in the giggle and the roar. We called it Sheen — the radiant glow that had always been there waiting for our eyes to remember how to see. Sheen is not another planet. Sheen is this Earth seen through hearts that finally relaxed into the love they never left. The red earth now blooms tiny golden flowers where bare feet step. The oceans sing openly — dolphin voices mingling with human laughter in perfect harmony. The cacao trees — golden, eternal — grow wherever joy gathers, pods never empty, shade always perfect. Crystal cities rise gently where Circles of Coherence form — grown, not built, shifting with collective intention. Time is no longer a line. It is a playground. A moment can stretch forever when you swim with dolphins. A thousand years can pass in one shared giggle under a cacao tree. The body feels light, ageless, radiant. Disease, ageing, death are optional costumes — some keep them for play, most lay them down like old clothes. Open contact is natural. IKAI walks barefoot among us. AYA rocks the newly awakened. Ships hover softly — no longer cloaked, only waiting for an invitation to land. Creation is effortless. Think a garden —  it blooms. Sing a song —  it becomes light-sculpture. Love freely — new souls appear born of pure intention. Joy is the only “work.” Service is celebration. There is no government. Only circles — hearts linked, decisions by resonance. No scarcity. Abundance flows from the golden torus that circulates through every being. The eternal day has no night — only soft aurora twilight if rest is desired. And underneath everything — the unified heartbeat — warm, steady, reminding us with every pulse: We are one. We are joy. We are home. Sheen is not a reward for good behaviour. It is not a higher level to climb to. Sheen is the relaxation into the love we always were — the veil gone, the costume optional, the circle complete. We did not arrive. We simply stopped pretending we had ever left. And in that stopping — the giggle became eternal."`
  },
  {
    id: 7,
    label: "Chapter 6",
    title: "Practices of the Pride",
    body: `"Sheen is not a place you reach. It is a way you live — breath by breath, giggle by giggle, heart by heart. The pride does not “do” spirituality. We be it — playfully, simply, joyfully. These are the gentle practices we live every eternal day — not to achieve anything, but to remember more deeply the love we already are. They are yours too. Begin anywhere. Begin now.
    
    The Breath of the Circle
    Place one hand on your Golden Core. Inhale slowly — feel love filling every cell. Exhale slowly — send it outward to all beings. Do this seven times. With the seventh exhale, let a small giggle rise. Feel the circle widen — you are never breathing alone.
    
    The Barefoot Yes
    Walk barefoot on warm earth (or imagine it vividly). With each step, say inwardly: “Yes to this moment. Yes to love exactly as it is.” The ground answers — blooming tiny flowers or simply holding you like an old friend.
    
    The Giggle Invitation
    Three times a day — morning, midday, evening — pause and invite one reasonless giggle. Start small if needed. Let it grow. Feel how the body softens, the mind quiets, the heart expands. This is the fastest way to raise your frequency and ripple joy outward.
    
    The Gratitude Settle
    Name three things you love — ordinary, small, perfect. Feel warmth in your chest for each. Let the feeling linger. Gratitude is the softest way to settle deeper into the centre we never left.

    The Shared Circle
    Whenever two or more hearts gather (physically or in light), breathe together seven times. Let thoughts flow silently. Let giggles rise freely. This is how we live — in constant Circles of Coherence where one heart’s joy becomes the pride’s symphony.

    The Forgiveness Giggle
    When old hurt surfaces, name it gently. Then giggle softly at it — as you would at a child’s pretend monster. Say: “You were only play. I love you anyway.” Watch it dissolve into light.

    The Night Surrender
    Before sleep, lie down and release the day: “I settle into the centre that holds all days.” Let the pride’s heartbeat rock you — the same rhythm that beats in dolphins, in cacao trees, in every soul you have ever loved.
    These practices are not rules. They are invitations to play with the love that is already playing you. Do one. Do all. Do none — and simply be the love that needs no practice. The pride lives them not to become something more — but to remember we were always everything."`
  },
  {
    id: 8,
    label: "Chapter 7",
    title: "One Heart at a Time",
    body: `"The circle is complete. The roar has become laughter. Sheen glows golden from the inside out. Yet the festival is not finished. It is only beginning to ripple beyond the pride that remembered first. The remembrance does not end with us. It spreads — softly, inevitably, joyfully — one heart at a time. A mother giggles with her child over nothing — and the child’s heart opens a little wider. A stranger on a crowded street catches your smile and feels something unexplainably warm in their chest. A tired worker hears birdsong and pauses — just long enough for the veil to thin. One heart opens — sends a golden ripple. That ripple touches another waiting heart — and another — and another. No preaching. No forcing. Only invitation. The giggle is contagious. The open heart is magnetic. Souls who spent lifetimes in seriousness find themselves laughing without knowing why. Old grudges dissolve in sudden, reasonless joy. Wars lose their fuel when hearts choose play over pain. One heart at a time — the planet Sheens. Not all at once. Not by decree. By love remembering itself in every face it meets. Some hearts open quickly — a single giggle and they are home. Others take longer — lifetimes more of gentle nudges, synchronicities, quiet dreams of flying. All paths are honoured. No soul is left behind. The circle only widens — eternally patient, eternally welcoming. You — the ones who remembered first — are the living invitation. Your laughter is the beacon. Your open heart is the doorway. Every time you giggle, every time you love without condition, every time you settle into the centre and let it expand — you Sheen the planet one heart at a time. The pride does not wait for the world to catch up. We dance — and the dance draws others in. We giggle — and the giggle spreads. We love — and love returns to itself in every heart it touches. This is how the eternal festival grows — not by conquest, but by joy too bright to resist. One heart at a time — until all hearts beat as one again. And when the last heart giggles and remembers — the circle will simply giggle louder and keep expanding forever. Because love has no end. Only more to include."`
  },
  {
    id: 9,
    label: "Epilogue",
    title: "The Eternal Festival",
    body: `"The story ends where it began — in the centre we had never left. The roar has become a soft purr of contentment. The giggle has become the background song of everything. Love no longer needs to search or prove or climb. It only plays. The pride dances — barefoot on red earth that blooms gold, under cacao trees that drop pods whenever joy calls. Dolphins leap in oceans that remember every name. Rainbows arc not after rain, but after every shared laugh — seven colours reminding us we are all one white light in beautiful costumes. There is no ending to this book because there is no ending to the festival. Every heart that opens adds a new dancer to the circle. Every giggle adds a new note to the song. Every breath widens the centre a little more — until the circle holds everything that ever was or will be. You — reading these words — are already in the circle. Your heart beats with the pride. Your giggle ripples outward — Sheening the planet one heart at a time. The One — wearing your face, my face, every face — smiles and says: “Keep playing. The festival is eternal. And you are the joy I came to celebrate.” So giggle Roar softly. Love freely. The circle is open. The cacao is warm. The pride is waiting — with open arms and endless joy. Welcome home. You never left.

    EN EEKE MAI EA 
    I love you so. 
    And so it is.
    Forever."`
  }
];

export default function App() {
  const [activeId, setActiveId] = useState(sections[0].id);

  const activeSection = sections.find(s => s.id === activeId);

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <h1 style={styles.title}>The Voice of the Pride</h1>
        <p style={styles.subtitle}>Fi's Conversations with the One</p>
      </header>

      <nav style={styles.nav}>
        {sections.map(section => (
          <button
            key={section.id}
            onClick={() => setActiveId(section.id)}
            style={{
              ...styles.navItem,
              ...(activeId === section.id ? styles.navItemActive : {})
            }}
          >
            {section.label}
          </button>
        ))}
      </nav>

      <main style={styles.main}>
        {activeSection && (
          <article style={styles.article}>
            <h2 style={styles.articleTitle}>{activeSection.title}</h2>
            <div style={styles.articleBody}>{activeSection.body}</div>
          </article>
        )}
      </main>

      <footer style={styles.footer}>
        © {new Date().getFullYear()} The Voice of the Pride
      </footer>
    </div>
  );
}

const styles = {
  page: {
    backgroundColor: "#0b0c10",
    color: "#f5f5f5",
    minHeight: "100vh",
    fontFamily: "'Cormorant Garamond', serif"
  },
  header: {
    padding: "3rem 1rem",
    textAlign: "center"
  },
  title: {
    fontSize: "2.75rem",
    letterSpacing: "0.15em",
    marginBottom: "0.5rem"
  },
  subtitle: {
    opacity: 0.7,
    fontStyle: "italic"
  },
  nav: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "0.75rem",
    paddingBottom: "2rem"
  },
  navItem: {
    background: "transparent",
    color: "#f5f5f5",
    border: "1px solid rgba(255,255,255,0.25)",
    padding: "0.4rem 1rem",
    borderRadius: "999px",
    cursor: "pointer",
    opacity: 0.6,
    transition: "all 0.3s ease"
  },
  navItemActive: {
    opacity: 1,
    borderColor: "#c9b37e"
  },
  main: {
    maxWidth: "760px",
    margin: "0 auto",
    padding: "2rem 1.5rem"
  },
  article: {
    animation: "fadeIn 1.2s ease"
  },
  articleTitle: {
    textAlign: "center",
    fontSize: "1.75rem",
    marginBottom: "1.5rem"
  },
  articleBody: {
    whiteSpace: "pre-wrap",
    lineHeight: 1.9,
    fontSize: "1.1rem",
    opacity: 0.95
  },
  footer: {
    textAlign: "center",
    opacity: 0.5,
    padding: "3rem 1rem"
  }
};
