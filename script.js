
const first = document.getElementById('imageOne');
const second = document.getElementById('imageTwo');
const beginButton = document.getElementById('beginButton');
const overlay = document.getElementById('openingOverlay');
const introScene = document.getElementById('introScene');
const dialogueScene = document.getElementById('dialogueScene');
const birthdayScene = document.getElementById('birthdayScene');

const music = document.getElementById('backgroundMusic');
const birthdayMusic = document.getElementById('birthdayMusic');
const soundToggle = document.getElementById('soundToggle');
const soundLabel = document.getElementById('soundLabel');
const particlesContainer = document.getElementById('particles');

const dialogueText = document.getElementById('dialogueText');
const dialogueCounter = document.getElementById('dialogueCounter');
const continueButton = document.getElementById('continueButton');

const dialogueImages = [
  document.getElementById('dialogueImageOne'),
  document.getElementById('dialogueImageTwo'),
  document.getElementById('dialogueImageThree')
];

let showingFirst = true;
let currentLine = 0;
let currentMusic = music;
let soundOn = false;

const dialogues = [
  {
    image: 0,
    text: 'Vaya… Parece que finalmente ha llegado este día, Lynn. Hoy no es una fecha cualquiera. Hoy celebramos algo que merece toda nuestra atención: tu existencia.'
  },
  {
    image: 1,
    text: 'Quizás no siempre te hayas dado cuenta de lo mucho que has avanzado. Has pasado por momentos difíciles, has enfrentado situaciones que no siempre fueron sencillas y, aun así, aquí estás.'
  },
  {
    image: 2,
    text: 'Has superado más cosas de las que probablemente reconoces. Y aunque algunas etapas hayan sido complicadas, cada una forma parte del camino que te ha traído hasta este momento.'
  },
  {
    image: 0,
    text: 'También has hecho un esfuerzo por cambiar, por aprender de tus experiencias y por ser una mejor versión de ti mismo. Eso requiere voluntad, paciencia y mucho valor.'
  },
  {
    image: 1,
    text: 'No cualquiera se detiene a mirar sus errores, reconoce lo que puede mejorar y decide seguir intentándolo. Ese esfuerzo, incluso cuando nadie lo ve, tiene un valor enorme.'
  },
  {
    image: 2,
    text: 'Y hay algo que no deberías olvidar: has sido fuerte. No porque todo haya sido fácil, sino porque has aguantado los momentos difíciles y has encontrado la manera de continuar.'
  },
  {
    image: 0,
    text: 'No tienes que ser perfecto, Lynn. No tienes que tener todo resuelto. Todavía tienes mucho por descubrir, muchas cosas por aprender y nuevas oportunidades para crecer.'
  },
  {
    image: 1,
    text: 'Deseo que este nuevo año de tu vida te traiga momentos felices, nuevas experiencias y razones para sentirte orgulloso de ti mismo. Ojalá también puedas reconocer todo lo bueno que hay en ti.'
  },
  {
    image: 2,
    text: 'Así que disfruta de este día. Hoy no tienes que preocuparte por nada más. Después de todo… hoy el protagonista eres tú. Feliz cumpleaños, Lynn.'
  }
];

// CAMBIO DE IMÁGENES DE LA PORTADA
setInterval(() => {
  if (introScene.hidden) return;

  showingFirst = !showingFirst;
  first.classList.toggle('active', showingFirst);
  second.classList.toggle('active', !showingFirst);
}, 4500);

// PARTÍCULAS
function createParticles() {
  for (let i = 0; i < 25; i++) {
    const particle = document.createElement('span');

    particle.classList.add('particle');
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.setProperty('--size', `${Math.random() * 3 + 1}px`);
    particle.style.setProperty('--duration', `${Math.random() * 12 + 10}s`);
    particle.style.setProperty('--delay', `${Math.random() * 15}s`);
    particle.style.setProperty('--drift', `${(Math.random() - 0.5) * 180}px`);

    particlesContainer.appendChild(particle);
  }
}

createParticles();

// SONIDO
function updateSoundButton() {
  soundToggle.setAttribute('aria-pressed', String(soundOn));
  soundLabel.textContent = soundOn ? 'SOUND ON' : 'SOUND OFF';
}

soundToggle.addEventListener('click', async () => {
  if (soundOn) {
    currentMusic.pause();
    soundOn = false;
    updateSoundButton();
    return;
  }

  try {
    await currentMusic.play();
    soundOn = true;
    updateSoundButton();
  } catch (error) {
    soundLabel.textContent = 'CHECK AUDIO FILE';
  }
});

async function startTrack(track) {
  if (currentMusic !== track) {
    currentMusic.pause();
    currentMusic.currentTime = 0;
    currentMusic = track;
  }

  try {
    await currentMusic.play();
    soundOn = true;
  } catch (error) {
    soundOn = false;
    soundLabel.textContent = 'CHECK AUDIO FILE';
  }

  updateSoundButton();
}

// MOSTRAR DIÁLOGOS
function showDialogue(index) {
  const line = dialogues[index];

  dialogueText.classList.remove('text-enter');
  dialogueImages.forEach((img, i) => {
    img.classList.toggle('active', i === line.image);
  });

  void dialogueText.offsetWidth;
  dialogueText.textContent = line.text;
  dialogueText.classList.add('text-enter');

  dialogueCounter.textContent =
    `${String(index + 1).padStart(2, '0')} / ${String(dialogues.length).padStart(2, '0')}`;

  const isLast = index === dialogues.length - 1;

  continueButton.innerHTML = isLast
    ? 'CONTEMPLA TU REGALO <b>✧</b>'
    : 'CONTINUAR <b>↗</b>';
}

// ENTRAR A LOS DIÁLOGOS
function enterDialogue() {
  introScene.classList.add('scene-exit');

  window.setTimeout(() => {
    introScene.hidden = true;
    dialogueScene.hidden = false;
    dialogueScene.classList.add('scene-enter');

    currentLine = 0;
    showDialogue(currentLine);
  }, 650);
}

beginButton.addEventListener('click', async () => {
  beginButton.disabled = true;

  await startTrack(music);

  overlay.classList.add('show');
  overlay.setAttribute('aria-hidden', 'false');

  window.setTimeout(() => {
    overlay.classList.remove('show');
    overlay.setAttribute('aria-hidden', 'true');
    enterDialogue();
  }, 1200);
});

// BOTÓN CONTINUAR
continueButton.addEventListener('click', () => {
  if (currentLine < dialogues.length - 1) {
    currentLine++;
    showDialogue(currentLine);
    return;
  }

  startBirthdayScene();
});

// ESCENA FINAL
async function startBirthdayScene() {
  dialogueScene.classList.add('scene-exit');

  window.setTimeout(async () => {
    dialogueScene.hidden = true;
    birthdayScene.hidden = false;
    birthdayScene.classList.add('scene-enter');

    await startTrack(birthdayMusic);
    revealBirthdayLights();
  }, 700);
}

// ENCENDER LUCES EN SECUENCIA

function revealBirthdayLights() {
    const container = document.getElementById("birthdayLights");

    // Cada letra está formada por puntos de luz
    const letters = {
        F: [
            "11111",
            "10000",
            "10000",
            "11110",
            "10000",
            "10000",
            "10000"
        ],
        E: [
            "11111",
            "10000",
            "10000",
            "11110",
            "10000",
            "10000",
            "11111"
        ],
        L: [
            "10000",
            "10000",
            "10000",
            "10000",
            "10000",
            "10000",
            "11111"
        ],
        I: [
            "11111",
            "00100",
            "00100",
            "00100",
            "00100",
            "00100",
            "11111"
        ],
        Z: [
            "11111",
            "00001",
            "00010",
            "00100",
            "01000",
            "10000",
            "11111"
        ],
        C: [
            "01111",
            "10000",
            "10000",
            "10000",
            "10000",
            "10000",
            "01111"
        ],
        U: [
            "10001",
            "10001",
            "10001",
            "10001",
            "10001",
            "10001",
            "01110"
        ],
        M: [
            "10001",
            "11011",
            "10101",
            "10101",
            "10001",
            "10001",
            "10001"
        ],
        P: [
            "11110",
            "10001",
            "10001",
            "11110",
            "10000",
            "10000",
            "10000"
        ],
        A: [
            "01110",
            "10001",
            "10001",
            "11111",
            "10001",
            "10001",
            "10001"
        ],
        Ñ: [
            "00100",
            "01010",
            "10001",
            "11001",
            "10101",
            "10011",
            "10001",
            "10001"
        ],
        O: [
            "01110",
            "10001",
            "10001",
            "10001",
            "10001",
            "10001",
            "01110"
        ],
        S: [
            "01111",
            "10000",
            "10000",
            "01110",
            "00001",
            "00001",
            "11110"
        ]
    };

    container.innerHTML = "";
    container.classList.remove("all-lit");

    const words = ["FELIZ", "CUMPLEAÑOS"];
    const bulbs = [];

    words.forEach(word => {
        const wordElement = document.createElement("div");
        wordElement.className = "birthday-word";

        [...word].forEach(character => {
            const letter = document.createElement("div");
            letter.className = "birthday-letter";

            
letters[character].forEach(line => {
    [...line].forEach(point => {
        const bulb = document.createElement("span");

        if (point === "1") {
            bulb.className = "bulb";
            bulbs.push(bulb);
        } else {
            bulb.className = "empty-bulb";
        }

        letter.appendChild(bulb);
    });
});


            wordElement.appendChild(letter);
        });

        container.appendChild(wordElement);
    });

    // Encender los bombillos uno por uno
    const initialDelay = 500;
    const delayBetweenLights = 45;

    bulbs.forEach((bulb, index) => {
        setTimeout(() => {
            bulb.classList.add("lit");
        }, initialDelay + index * delayBetweenLights);
    });

    // Cuando todas estén encendidas, iniciar el parpadeo
    const totalTime = initialDelay + bulbs.length * delayBetweenLights;

    setTimeout(() => {
        container.classList.add("all-lit");

        document.querySelector(".birthday-name")
            ?.classList.add("name-appear");

        document.querySelector(".birthday-message")
            ?.classList.add("name-appear");

    }, totalTime + 500);
}


// ESTRELLAS DE LA ESCENA FINAL
const starField = document.getElementById('starField');

for (let i = 0; i < 45; i++) {
  const star = document.createElement('i');

  star.className = 'tiny-star';
  star.style.left = `${Math.random() * 100}%`;
  star.style.top = `${Math.random() * 100}%`;
  star.style.animationDelay = `${Math.random() * 4}s`;

  starField.appendChild(star);
}
