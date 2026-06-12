const data = [
  {
    place: "Dolomiti · Veneto",
    title: "TRE CIME",
    title2: "DI LAVAREDO",
    description:
      "Nel cuore delle Dolomiti, patrimonio UNESCO, le Tre Cime di Lavaredo svettano come guglie di roccia dorata al tramonto. Sentieri panoramici, rifugi alpini e pareti leggendarie ne fanno il simbolo indiscusso dell'alta montagna italiana.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Drei_Zinnen_Tre_Cime_di_Lavaredo_Dolomites.jpg/1920px-Drei_Zinnen_Tre_Cime_di_Lavaredo_Dolomites.jpg",
  },
  {
    place: "Costiera Amalfitana · Campania",
    title: "POSITANO",
    title2: "COSTIERA",
    description:
      "Casette pastello aggrappate alla roccia, scalinate fiorite di buganvillee e un mare turchese: Positano è la perla della Costiera Amalfitana, dove la dolce vita incontra il profumo dei limoni e il sole del Mediterraneo.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Positano_panorama_01.jpg/1920px-Positano_panorama_01.jpg",
  },
  {
    place: "Lago di Como · Lombardia",
    title: "BELLAGIO",
    title2: "PERLA DEL LARIO",
    description:
      "Soprannominata la perla del Lario, Bellagio domina il punto in cui il Lago di Como si divide in due rami. Ville eleganti, giardini all'italiana e viuzze acciottolate si specchiano in acque incorniciate dalle Prealpi.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Town_of_Bellagio_%28Lake_Como%29_seen_from_the_lake_%2836722979021%29.jpg/1920px-Town_of_Bellagio_%28Lake_Como%29_seen_from_the_lake_%2836722979021%29.jpg",
  },
  {
    place: "Cinque Terre · Liguria",
    title: "MANAROLA",
    title2: "CINQUE TERRE",
    description:
      "Sospesa sul mare ligure, Manarola allinea le sue case color confetto lungo la scogliera. Tra vigneti terrazzati e sentieri a picco sull'acqua, le Cinque Terre regalano alcuni dei tramonti più romantici d'Italia.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Manarola_NW_Cinque_Terre_Sep23_A7C_07233.jpg/1920px-Manarola_NW_Cinque_Terre_Sep23_A7C_07233.jpg",
  },
  {
    place: "Roma · Lazio",
    title: "COLOSSEO",
    title2: "CITTÀ ETERNA",
    description:
      "Simbolo immortale della Città Eterna, il Colosseo è il più grande anfiteatro mai costruito. Duemila anni di storia raccontano gladiatori, imperatori e la grandezza di Roma, oggi una delle nuove sette meraviglie del mondo.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Colosseum_of_Rome%2C_Italy.jpg/1920px-Colosseum_of_Rome%2C_Italy.jpg",
  },
  {
    place: "Venezia · Veneto",
    title: "CANAL",
    title2: "GRANDE",
    description:
      "Una città costruita sull'acqua: il Canal Grande serpeggia tra palazzi gotici, ponti e gondole. Dal ponte di Rialto alla Basilica della Salute, Venezia è un capolavoro galleggiante senza eguali al mondo.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Panorama_of_Canal_Grande_and_Ponte_di_Rialto%2C_Venice_-_September_2017.jpg/1920px-Panorama_of_Canal_Grande_and_Ponte_di_Rialto%2C_Venice_-_September_2017.jpg",
  },
  {
    place: "Val d'Orcia · Toscana",
    title: "VAL",
    title2: "D'ORCIA",
    description:
      "Dolci colline, filari di cipressi e borghi medievali disegnano la Val d'Orcia, paesaggio toscano dipinto fin dal Rinascimento. Patrimonio UNESCO, è il ritratto perfetto e senza tempo della campagna italiana.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Cypress_avenue_at_Via_Cassia_in_Val_d%27Orcia.jpg/1920px-Cypress_avenue_at_Via_Cassia_in_Val_d%27Orcia.jpg",
  },
  {
    place: "Matera · Basilicata",
    title: "SASSI",
    title2: "DI MATERA",
    description:
      "Scavata nella roccia, Matera è una delle città abitate più antiche del mondo. I Sassi, labirinto di grotte e chiese rupestri illuminate al tramonto, custodiscono un fascino senza tempo, patrimonio dell'umanità.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Panorama_dei_Sassi_di_Matera.jpg/1920px-Panorama_dei_Sassi_di_Matera.jpg",
  },
];

const _ = (id) => document.getElementById(id);
const cards = data
  .map(
    (i, index) =>
      `<div class="card" id="card${index}" style="background-image:url(${i.image})"  ></div>`
  )
  .join("");

const cardContents = data
  .map(
    (i, index) => `<div class="card-content" id="card-content-${index}">
<div class="content-start"></div>
<div class="content-place">${i.place}</div>
<div class="content-title-1">${i.title}</div>
<div class="content-title-2">${i.title2}</div>

</div>`
  )
  .join("");

const sildeNumbers = data
  .map(
    (_, index) => `<div class="item" id="slide-item-${index}" >${index + 1}</div>`
  )
  .join("");
_("demo").innerHTML = cards + cardContents;
_("slide-numbers").innerHTML = sildeNumbers;

const range = (n) =>
  Array(n)
    .fill(0)
    .map((i, j) => i + j);
const set = gsap.set;

function getCard(index) {
  return `#card${index}`;
}
function getCardContent(index) {
  return `#card-content-${index}`;
}
function getSliderItem(index) {
  return `#slide-item-${index}`;
}

function animate(target, duration, properties) {
  return new Promise((resolve) => {
    gsap.to(target, {
      ...properties,
      duration: duration,
      onComplete: resolve,
    });
  });
}

let order = data.map((_, index) => index);
let detailsEven = true;

let offsetTop = 200;
let offsetLeft = 700;
let cardWidth = 200;
let cardHeight = 300;
let gap = 40;
let numberSize = 50;
let progressWidth = 500;
let pagLeft = 0;
let pagTop = 0;
let loopToken = 0;
const ease = "sine.inOut";

// Responsive layout: pick card sizes, offsets and pagination geometry
// for the current viewport. Mobile-first thresholds match style.css.
function setLayoutVars() {
  const w = window.innerWidth;
  const h = window.innerHeight;

  if (w >= 1024) {
    cardWidth = 200;
    cardHeight = 300;
    gap = 40;
    numberSize = 50;
    progressWidth = 500;
    offsetLeft = w - 830;
    pagLeft = w - 830;
  } else if (w >= 640) {
    cardWidth = 160;
    cardHeight = 235;
    gap = 28;
    numberSize = 48;
    progressWidth = 320;
    offsetLeft = w - 600;
    pagLeft = 40;
  } else {
    cardWidth = 118;
    cardHeight = 172;
    gap = 16;
    numberSize = 42;
    progressWidth = Math.max(140, Math.min(240, w - 130));
    // Let the preview cards peek in from the right edge on phones.
    offsetLeft = w - Math.round(cardWidth * 1.7);
    pagLeft = 20;
  }

  offsetTop = h - (cardHeight + 130);
  pagTop = offsetTop + cardHeight + 24;
  if (pagTop > h - 60) pagTop = h - 60;
}

function setDetailsContent(sel, d) {
  document.querySelector(`${sel} .place-box .text`).textContent = d.place;
  document.querySelector(`${sel} .title-1`).textContent = d.title;
  document.querySelector(`${sel} .title-2`).textContent = d.title2;
  document.querySelector(`${sel} .desc`).textContent = d.description;
}

function init(replay = false) {
  loopToken++;
  const myToken = loopToken;
  setLayoutVars();
  gsap.set(".card", { scale: 1 }); // clear any leftover scale from a prior loop
  const [active, ...rest] = order;
  const detailsActive = detailsEven ? "#details-even" : "#details-odd";
  const detailsInactive = detailsEven ? "#details-odd" : "#details-even";
  const { innerWidth: width } = window;

  gsap.set("#pagination", {
    top: pagTop,
    left: pagLeft,
    y: 200,
    opacity: 0,
    zIndex: 60,
  });
  gsap.set([".progress-sub-container", ".progress-sub-background"], {
    width: progressWidth,
  });
  gsap.set("nav", { y: -200, opacity: 0 });

  gsap.set(getCard(active), {
    x: 0,
    y: 0,
    width: window.innerWidth,
    height: window.innerHeight,
  });
  gsap.set(getCardContent(active), { x: 0, y: 0, opacity: 0 });
  gsap.set(detailsActive, { opacity: 0, zIndex: 22, x: -200 });
  gsap.set(detailsInactive, { opacity: 0, zIndex: 12 });
  gsap.set(`${detailsInactive} .text`, { y: 100 });
  gsap.set(`${detailsInactive} .title-1`, { y: 100 });
  gsap.set(`${detailsInactive} .title-2`, { y: 100 });
  gsap.set(`${detailsInactive} .desc`, { y: 50 });
  gsap.set(`${detailsInactive} .cta`, { y: 60 });

  gsap.set(".progress-sub-foreground", {
    width: progressWidth * (1 / order.length) * (active + 1),
  });

  rest.forEach((i, index) => {
    gsap.set(getCard(i), {
      x: offsetLeft + 400 + index * (cardWidth + gap),
      y: offsetTop,
      width: cardWidth,
      height: cardHeight,
      zIndex: 30,
      borderRadius: 10,
    });
    gsap.set(getCardContent(i), {
      x: offsetLeft + 400 + index * (cardWidth + gap),
      zIndex: 40,
      y: offsetTop + cardHeight - 100,
      opacity: 1,
    });
    gsap.set(getSliderItem(i), { x: (index + 1) * numberSize });
  });

  gsap.set(".indicator", { x: -window.innerWidth });

  const startDelay = replay ? 0 : 0.6;

  if (replay) {
    // Resize re-layout: skip the white intro cover, just resume the loop.
    gsap.set(".cover", { x: width + 400 });
    setTimeout(() => loop(myToken), 400);
  } else {
    gsap.to(".cover", {
      x: width + 400,
      delay: 0.5,
      ease,
      onComplete: () => {
        setTimeout(() => {
          loop(myToken);
        }, 500);
      },
    });
  }
  rest.forEach((i, index) => {
    gsap.to(getCard(i), {
      x: offsetLeft + index * (cardWidth + gap),
      zIndex: 30,
      delay: 0.05 * index,
      ease,
      delay: startDelay,
    });
    gsap.to(getCardContent(i), {
      x: offsetLeft + index * (cardWidth + gap),
      zIndex: 40,
      delay: 0.05 * index,
      ease,
      delay: startDelay,
    });
  });
  gsap.to("#pagination", { y: 0, opacity: 1, ease, delay: startDelay });
  gsap.to("nav", { y: 0, opacity: 1, ease, delay: startDelay });
  gsap.to(detailsActive, { opacity: 1, x: 0, ease, delay: startDelay });
}

let clicks = 0;

function step() {
  return new Promise((resolve) => {
    order.push(order.shift());
    detailsEven = !detailsEven;

    const detailsActive = detailsEven ? "#details-even" : "#details-odd";
    const detailsInactive = detailsEven ? "#details-odd" : "#details-even";

    document.querySelector(`${detailsActive} .place-box .text`).textContent =
      data[order[0]].place;
    document.querySelector(`${detailsActive} .title-1`).textContent =
      data[order[0]].title;
    document.querySelector(`${detailsActive} .title-2`).textContent =
      data[order[0]].title2;
    document.querySelector(`${detailsActive} .desc`).textContent =
      data[order[0]].description;

    gsap.set(detailsActive, { zIndex: 22 });
    gsap.to(detailsActive, { opacity: 1, delay: 0.4, ease });
    gsap.to(`${detailsActive} .text`, {
      y: 0,
      delay: 0.1,
      duration: 0.7,
      ease,
    });
    gsap.to(`${detailsActive} .title-1`, {
      y: 0,
      delay: 0.15,
      duration: 0.7,
      ease,
    });
    gsap.to(`${detailsActive} .title-2`, {
      y: 0,
      delay: 0.15,
      duration: 0.7,
      ease,
    });
    gsap.to(`${detailsActive} .desc`, {
      y: 0,
      delay: 0.3,
      duration: 0.4,
      ease,
    });
    gsap.to(`${detailsActive} .cta`, {
      y: 0,
      delay: 0.35,
      duration: 0.4,
      onComplete: resolve,
      ease,
    });
    gsap.set(detailsInactive, { zIndex: 12 });

    const [active, ...rest] = order;
    const prv = rest[rest.length - 1];

    gsap.set(getCard(prv), { zIndex: 10 });
    gsap.set(getCard(active), { zIndex: 20 });
    gsap.to(getCard(prv), { scale: 1.5, ease });

    gsap.to(getCardContent(active), {
      y: offsetTop + cardHeight - 10,
      opacity: 0,
      duration: 0.3,
      ease,
    });
    gsap.to(getSliderItem(active), { x: 0, ease });
    gsap.to(getSliderItem(prv), { x: -numberSize, ease });
    gsap.to(".progress-sub-foreground", {
      width: progressWidth * (1 / order.length) * (active + 1),
      ease,
    });

    gsap.to(getCard(active), {
      x: 0,
      y: 0,
      ease,
      width: window.innerWidth,
      height: window.innerHeight,
      borderRadius: 0,
      onComplete: () => {
        const xNew = offsetLeft + (rest.length - 1) * (cardWidth + gap);
        gsap.set(getCard(prv), {
          x: xNew,
          y: offsetTop,
          width: cardWidth,
          height: cardHeight,
          zIndex: 30,
          borderRadius: 10,
          scale: 1,
        });

        gsap.set(getCardContent(prv), {
          x: xNew,
          y: offsetTop + cardHeight - 100,
          opacity: 1,
          zIndex: 40,
        });
        gsap.set(getSliderItem(prv), { x: rest.length * numberSize });

        gsap.set(detailsInactive, { opacity: 0 });
        gsap.set(`${detailsInactive} .text`, { y: 100 });
        gsap.set(`${detailsInactive} .title-1`, { y: 100 });
        gsap.set(`${detailsInactive} .title-2`, { y: 100 });
        gsap.set(`${detailsInactive} .desc`, { y: 50 });
        gsap.set(`${detailsInactive} .cta`, { y: 60 });
        clicks -= 1;
        if (clicks > 0) {
          step();
        }
      },
    });

    rest.forEach((i, index) => {
      if (i !== prv) {
        const xNew = offsetLeft + index * (cardWidth + gap);
        gsap.set(getCard(i), { zIndex: 30 });
        gsap.to(getCard(i), {
          x: xNew,
          y: offsetTop,
          width: cardWidth,
          height: cardHeight,
          ease,
          delay: 0.1 * (index + 1),
        });

        gsap.to(getCardContent(i), {
          x: xNew,
          y: offsetTop + cardHeight - 100,
          opacity: 1,
          zIndex: 40,
          ease,
          delay: 0.1 * (index + 1),
        });
        gsap.to(getSliderItem(i), { x: (index + 1) * numberSize, ease });
      }
    });
  });
}

async function loop(token) {
  if (token !== loopToken) return;
  await animate(".indicator", 2, { x: 0 });
  if (token !== loopToken) return;
  await animate(".indicator", 0.8, { x: window.innerWidth, delay: 0.3 });
  if (token !== loopToken) return;
  set(".indicator", { x: -window.innerWidth });
  await step();
  if (token !== loopToken) return;
  loop(token);
}

// Re-layout cleanly on viewport changes (orientation, resize, devtools).
let resizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    loopToken++; // cancel any running loop
    // Stop only the carousel's in-flight tweens — leave the polaroid
    // ScrollTrigger animation untouched.
    gsap.killTweensOf([
      ".card",
      ".card-content",
      ".slide-numbers .item",
      ".indicator",
      ".progress-sub-foreground",
      "#pagination",
      "nav",
      ".details",
      ".details .text",
      ".details .title-1",
      ".details .title-2",
      ".details .desc",
      ".details .cta",
      ".cover",
    ]);
    order = data.map((_, index) => index);
    detailsEven = true;
    clicks = 0;
    setDetailsContent("#details-even", data[0]);
    init(true);
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }, 280);
});

async function loadImage(src) {
  return new Promise((resolve, reject) => {
    let img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

async function loadImages() {
  const promises = data.map(({ image }) => loadImage(image));
  return Promise.all(promises);
}

async function start() {
  try {
    await loadImages();
    init();
  } catch (error) {
    console.error("One or more images failed to load", error);
  }
}

start();

/* ============================================================
   PHASE 2 — Travel diary: Polaroids that stack on scroll
   (GSAP ScrollTrigger + Lenis smooth scrolling)
   ============================================================ */
const polaroidData = [
  {
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Gelato%2C_Florence%2C_Italy_2016.jpg/1280px-Gelato%2C_Florence%2C_Italy_2016.jpg",
    caption: "Gelato a Firenze 🍦",
  },
  {
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Fuente_de_Trevi%2C_Roma%2C_Italia%2C_2022-09-15%2C_DD_02.jpg/1280px-Fuente_de_Trevi%2C_Roma%2C_Italia%2C_2022-09-15%2C_DD_02.jpg",
    caption: "Un desiderio a Fontana di Trevi",
  },
  {
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/The_Leaning_Tower_of_Pisa_SB.jpeg/1280px-The_Leaning_Tower_of_Pisa_SB.jpeg",
    caption: "Reggo la Torre di Pisa!",
  },
  {
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/Florence_from_the_Duomo_terrace_%2861408p%29.jpg/1280px-Florence_from_the_Duomo_terrace_%2861408p%29.jpg",
    caption: "Firenze dai tetti",
  },
  {
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/Gondola_on_the_Canal_Grande_in_Venice.jpg/1280px-Gondola_on_the_Canal_Grande_in_Venice.jpg",
    caption: "In gondola a Venezia",
  },
  {
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Margherita_Originale.JPG/1280px-Margherita_Originale.JPG",
    caption: "Pizza vera a Napoli 🍕",
  },
  {
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Florence_-_Vespa_Vanishing_Point.jpg/1280px-Florence_-_Vespa_Vanishing_Point.jpg",
    caption: "In Vespa per la città",
  },
  {
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/Vineyards_in_Tuscany_quality_image.jpg/1280px-Vineyards_in_Tuscany_quality_image.jpg",
    caption: "Tra i vigneti del Chianti",
  },
  {
    image:
      "https://upload.wikimedia.org/wikipedia/commons/9/9f/Cappuccino_latte_art_2006-04-14.jpg",
    caption: "Cappuccino del mattino ☕",
  },
  {
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Limone_sul_Garda_Blick_auf_den_Lago_di_Garda_%26_Limone_sul_Garda_03.jpg/1280px-Limone_sul_Garda_Blick_auf_den_Lago_di_Garda_%26_Limone_sul_Garda_03.jpg",
    caption: "Limone sul Garda",
  },
  {
    image:
      "https://upload.wikimedia.org/wikipedia/commons/4/4d/Cinqueterre0005.jpg",
    caption: "Tramonto alle Cinque Terre",
  },
  {
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Piazza_di_Spagna_%28Spanish_Steps%29_%288094422834%29.jpg/1280px-Piazza_di_Spagna_%28Spanish_Steps%29_%288094422834%29.jpg",
    caption: "Scalinata di Spagna, Roma",
  },
];

const polaroidsEl = document.getElementById("polaroids");
if (polaroidsEl) {
  polaroidsEl.innerHTML = polaroidData
    .map(
      (p, i) => `<div class="polaroid" id="polaroid-${i}">
        <div class="polaroid-img" style="background-image:url(${p.image})"></div>
        <div class="polaroid-cap">${p.caption}</div>
      </div>`
    )
    .join("");
}

/* ---- Typical-Italy grid (food, old crafts, elders, scenes) ---- */
const tipicaData = [
  {
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Men_of_Randazzo_%28356556327%29.jpg/1280px-Men_of_Randazzo_%28356556327%29.jpg",
    alt: "Anziani che chiacchierano in piazza, Sicilia",
  },
  {
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Gondoliere_2006.jpg/1280px-Gondoliere_2006.jpg",
    alt: "Gondoliere a Venezia",
  },
  {
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Tradizioni_familiari_Raccolta_olive_wlk_olive_in_cassetta.jpg/1280px-Tradizioni_familiari_Raccolta_olive_wlk_olive_in_cassetta.jpg",
    alt: "Raccolta delle olive",
  },
  {
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/Grape_harvest_-_La_vendemmia.jpg/1280px-Grape_harvest_-_La_vendemmia.jpg",
    alt: "La vendemmia",
  },
  {
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Parmigiano-Reggiano_in_salt_bath.JPG/1280px-Parmigiano-Reggiano_in_salt_bath.JPG",
    alt: "Stagionatura del Parmigiano Reggiano",
  },
  {
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Four_Parmigiano-Reggiano_wheels_with_classifications.JPG/1280px-Four_Parmigiano-Reggiano_wheels_with_classifications.JPG",
    alt: "Forme di Parmigiano Reggiano",
  },
  {
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Espresso_coffee.jpg/1280px-Espresso_coffee.jpg",
    alt: "Caffè espresso",
  },
  {
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/Domodossola_caffe_bar_stazione_140516.jpg/1280px-Domodossola_caffe_bar_stazione_140516.jpg",
    alt: "Bar di paese",
  },
  {
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/Marina_Grande_di_Sorrento_%5E5_-_panoramio.jpg/1280px-Marina_Grande_di_Sorrento_%5E5_-_panoramio.jpg",
    alt: "Marina dei pescatori, Sorrento",
  },
  {
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Margherita_Originale.JPG/1280px-Margherita_Originale.JPG",
    alt: "Pizza margherita",
  },
  {
    image:
      "https://upload.wikimedia.org/wikipedia/commons/1/16/Hanged_Out_Into_the_Light_to_Dry_%28Siena%2C_Italy%2C_2015%29.jpg",
    alt: "Panni stesi al sole, Siena",
  },
  {
    image:
      "https://upload.wikimedia.org/wikipedia/commons/5/5d/Impagliatore.jpg",
    alt: "Impagliatore di sedie, mestiere antico",
  },
];

const bimViewport = document.getElementById("bim-viewport");
if (bimViewport) {
  const landscapePattern = [
    [false, true, false, true],
    [true, false, true, false],
    [false, true, false, true],
  ];
  let html = "";
  let idx = 0;
  for (let r = 0; r < 3; r++) {
    const rowClass = r === 1 ? "bim-row bim-row-b" : "bim-row bim-row-a";
    html += `<div class="${rowClass}">`;
    for (let c = 0; c < 4; c++) {
      const item = tipicaData[idx++];
      if (!item) continue;
      const land = landscapePattern[r][c] ? " bim-card-landscape" : "";
      html += `<div class="bim-card${land}"><img src="${item.image}" alt="${item.alt}" loading="lazy"></div>`;
    }
    html += `</div>`;
  }
  bimViewport.innerHTML = html;
}

function initTravelScroll() {
  if (typeof ScrollTrigger === "undefined" || typeof Lenis === "undefined") {
    console.warn("ScrollTrigger or Lenis missing — skipping travel scroll.");
    return;
  }
  gsap.registerPlugin(ScrollTrigger);

  // Smooth scrolling, synced with ScrollTrigger and the GSAP ticker.
  const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
  window.lenis = lenis; // exposed for programmatic scroll / debugging
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  const cards = gsap.utils.toArray(".polaroid");
  if (!cards.length) return;

  // Each card rises from the bottom centre and settles into a dome arc:
  // early cards to the left, middle high above the centre, later cards to
  // the right — so the photos and captions stay readable.
  const jitter = cards.map(() => gsap.utils.random(-9, 9));
  const scatterX = cards.map(() => gsap.utils.random(-1, 1));
  const scatterY = cards.map(() => gsap.utils.random(-1, 1));
  cards.forEach((card) => {
    gsap.set(card, {
      xPercent: -50,
      yPercent: -50,
      y: window.innerHeight,
      rotation: 0,
    });
  });

  const N = cards.length;
  ScrollTrigger.create({
    trigger: ".cards-section",
    start: "top top",
    end: () => `+=${window.innerHeight * N * 0.55}`,
    pin: true,
    pinSpacing: true,
    scrub: 1,
    invalidateOnRefresh: true,
    onUpdate: (self) => {
      const progress = self.progress;
      const holdStart = 0.8; // arc fully formed by here, then it holds
      const per = holdStart / N;
      const W = window.innerWidth;
      const H = window.innerHeight;
      const cardScale = W < 700 ? 0.62 : 0.7; // bigger polaroids
      const cardW = 250 * cardScale;
      const cardH = 320 * cardScale;
      const cols = W < 700 ? 3 : 4;
      const rows = Math.ceil(N / cols);
      const cellW = Math.max(120, (W - cardW - 24) / cols);
      const cellH = Math.max(120, (H - cardH - 110) / rows);

      cards.forEach((card, i) => {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const centerX = (col - (cols - 1) / 2) * cellW;
        const centerY = (row - (rows - 1) / 2) * cellH;
        // big random offset within each cell → casually scattered, not lined up
        const targetX = centerX + scatterX[i] * cellW * 0.45;
        const targetY = centerY + scatterY[i] * cellH * 0.45;
        const targetRot = jitter[i] * 1.7;

        let cp = (progress - i * per) / per;
        cp = Math.max(0, Math.min(1, cp));

        gsap.set(card, {
          x: targetX * cp,
          y: H * (1 - cp) + targetY * cp,
          rotation: targetRot * cp,
          scale: 1 + (cardScale - 1) * cp,
          zIndex: i + 1,
        });
      });
    },
  });

  // "Typical Italy" grid: starts zoomed in, scales out to reveal the full
  // grid while top/bottom rows and the middle row drift in opposite ways,
  // then the title + CTA fade in.
  if (document.querySelector(".bim-viewport")) {
    const bimTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".bim",
        start: "top top",
        end: () => `+=${window.innerHeight * 2.2}`,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
      },
    });
    bimTl
      .fromTo(
        ".bim-viewport",
        { scale: 2.6 },
        { scale: 1, ease: "none", duration: 1 },
        0
      )
      .fromTo(
        ".bim-row-a",
        { xPercent: -14 },
        { xPercent: 0, ease: "none", duration: 1 },
        0
      )
      .fromTo(
        ".bim-row-b",
        { xPercent: 14 },
        { xPercent: 0, ease: "none", duration: 1 },
        0
      )
      .fromTo(
        ".bim-info",
        { autoAlpha: 0, scale: 0.92 },
        { autoAlpha: 1, scale: 1, ease: "power2.out", duration: 0.4 },
        0.62
      );
  }
}

initTravelScroll();
