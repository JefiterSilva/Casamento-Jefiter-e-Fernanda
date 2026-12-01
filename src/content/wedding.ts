import type { WeddingContent } from "./types";

/**
 * Edita este ficheiro para personalizar o convite.
 * Fotos: troca `src` por um caminho local, por exemplo "/fotos/hero.jpg",
 * depois de colocares o ficheiro em public/fotos/.
 */

const address =
  "Rua Bernardo Marques, 17, 2725-033 Algueirão-Mem Martins, Sintra";
const mapsQuery = encodeURIComponent(address);

const phoneDisplay = "910 330 646";
const nibDisplay = "PT50 0035 0786 00071742030 08";
const phoneRaw = "910330646";

export const wedding: WeddingContent = {
  couple: {
    partnerA: "Jefiter",
    partnerB: "Fernanda",
    dateLabel: "Sábado, 08 de maio de 2027",
    welcome: "Estamos felizes por vos receber neste dia.",
    invite: "Convidamos você para a celebração do nosso casamento",
    blessing: "Com a bênção de Deus e de nossos pais",
    parents: {
      left: ["Antonio Jose da Silva", "Maralina Ribeiro da Silva"],
      right: ["Valter Farias da Silva", "Jailma Marques da Silva Gonçalves"],
    },
  },
  heroImage: {
    src: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&h=1200&q=80",
    alt: "Jefiter e Fernanda a caminhar juntos",
  },
  venue: {
    eyebrow: "O local",
    title: "Centro Domus",
    name: "Comunidade Cristã no Algueirão",
    address,
    description:
      "Após a cerimónia, teremos o prazer de vos receber para um momento de convívio, acompanhado de um buffet de salgados e petiscos, que terá lugar no mesmo espaço, para que possamos celebrar este dia especial juntos, do início ao fim.",
    mapsUrl: `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`,
    wazeUrl: `https://waze.com/ul?q=${mapsQuery}&navigate=yes`,
    gallery: [
      {
        src: "/fotos/centro-domus.jpg",
        alt: "Mesas postas no jardim da quinta",
      },
      {
        src: "/fotos/centro-domus01.jpeg",
        alt: "Detalhe da mesa do copo-d'água",
      },
      {
        src: "/fotos/centro-domus02.jpg",
        alt: "Detalhe da mesa do copo-d'água",
      },
    ],
  },
  timeline: {
    eyebrow: "Cronograma",
    title: "O nosso dia",
    events: [
      {
        time: "11:00",
        title: "Cerimónia",
        description: "O sim, dito devagar, com toda a gente à volta.",
        icon: "church",
      },
      {
        time: "12:30",
        title: "Buffet",
        description: "Fotos com os noivos, enquanto a luz ainda está alta.",
        icon: "camera",
      },
      {
        time: "14:00",
        title: "Fotos com os Noivos",
        description: "Para que possamos celebrar este dia especial juntos.",
        icon: "wine",
      },
      {
        time: "16:00",
        title: "Corte do Bolo",
        description: "A fatia que não se recusa.",
        icon: "cake",
      },
    ],
  },
  dressCode: {
    eyebrow: "Dress code",
    title: "PADRINHOS E MADRINHAS",
    description:
      "Queridos convidados, o nosso casamento é um momento especial e, como tal, queremos que todos se sintam incríveis. Por isso vistam-se com elegância e conforto. Acima de tudo, queremos que se sintam bem e aproveitem cada momento deste dia connosco!",
    intro:
      "Vistam-se com elegância e conforto. Venham prontos para um casamento bonito e para dançar até tarde.",
    men: "Desejamos que vocês se sintam elegantes e confortáveis. Por isso, acreditamos que ninguém melhor do que cada um de vocês para escolher o modelo que mais lhe agrada, padrinhos utilizando fato cinza claro e gravata em harmonia com o vestido da madrinha, e madrinhas utilizando o vestido na cor verde-oliva.",
    women:
      "Desejamos que você se sinta elegante e confortável. Por isso, acreditamos que ninguém melhor do que você para escolher o modelo de vistido que mais lhe agrada.",
    avoidNote: "Pedimos que evitem branco, bege e tons demasiado próximos.",
    images: [
      {
        src: "/vestido1.png",
        alt: "Referência de vestido verde-oliva para madrinhas",
      },
      {
        src: "/terno1.png",
        alt: "Referência de terno cinzento com gravata verde-oliva para padrinhos",
      },
    ],
    colors: [
      { name: "", hex: "#545e43" },
      { name: "", hex: "#787143" },
      { name: "", hex: "#858056" },
      { name: "", hex: "#a6a39e" },
    ],
  },
  gift: {
    eyebrow: "Sugest",
    title: "Sugestão de Presente",
    message:
      "Queridos convidados, dividir esse momento especial com vocês é o que mais desejamos, não fizemos lista de presentes, mas caso queria nos abençoar, sugerimos uma contribuição em NIB/MB WAY.",
    phoneDisplay,
    nibDisplay,
    phoneRaw,
    qrValue: phoneRaw,
  },
  rsvp: {
    title: "Confirma a tua Presença",
    label: "RSVP",
    message:
      "Por favor, confirme a sua presença até ao dia 01/03/2027, pelo WhatsApp.",
    cta: "Confirmar presença",
    phoneDisplay,
    whatsappUrl: `https://wa.me/351${phoneRaw}?text=${encodeURIComponent(
      "Olá! Confirmo a minha presença no casamento de Jefiter e Fernanda.",
    )}`,
  },
};
