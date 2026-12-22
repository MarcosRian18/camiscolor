/**
 * Conteúdo demonstrativo do site — tudo aqui pode ser substituído.
 * Nomes, textos, preços e links são exemplos para a primeira versão.
 */
import chibiGlasses from "@/assets/chibi_glasses_portrait.jpg";
import rosesStars from "@/assets/roses_stars_fullbody_portrait.jpg";
import chibiWitch from "@/assets/chibi_witch_portrait.jpg";
import chibiCat from "@/assets/chibi_cat_portrait.jpg";
import tealCoat from "@/assets/teal_coat_fullbody_portrait.jpg";
import whiteHairIcon from "@/assets/white_hair_icon_square.jpg";
import pinkBobIcon from "@/assets/pink_bob_icon_square.jpg";
import roseCrown from "@/assets/rose_crown_halfbody_portrait.jpg";
import headphones from "@/assets/headphones_halfbody_portrait.jpg";
import refSheet from "@/assets/silver_hair_reference_sheet_landscape.jpg";

export const artist = {
  name: "camiscolor",
  title: "Character Designer & Digital Illustrator",
  tagline: "Transformando ideias em personagens e ilustrações únicas.",
  intro:
    "Ilustrações 2D com alma de anime: personagens com personalidade, cores que contam histórias e acabamento feito à mão, do esboço à arte final.",
  avatar: chibiGlasses,
  heroArt: rosesStars,
};

export type CategoryId = "chibi" | "fullbody" | "icon" | "halfbody";

export const categories: {
  id: CategoryId;
  label: string;
  short: string;
  description: string;
}[] = [
  {
    id: "chibi",
    label: "Chibi",
    short: "Chibi",
    description:
      "Proporções pequenas, cabeças grandes e muito charme. Poses e expressões fofas e estilizadas.",
  },
  {
    id: "fullbody",
    label: "Pintura básica — Full Body",
    short: "Full Body",
    description:
      "Personagem de corpo inteiro com pintura básica, mostrando pose, roupa e anatomia por completo.",
  },
  {
    id: "icon",
    label: "Ícones",
    short: "Icon",
    description: "Foco no rosto e na cabeça: expressões marcantes, ideais para avatar e perfil.",
  },
  {
    id: "halfbody",
    label: "Meio corpo — Half Body",
    short: "Half Body",
    description:
      "Da cintura para cima, valorizando expressão, emoção e os detalhes de roupas e acessórios.",
  },
];

export const categoryLabel = (id: CategoryId) =>
  categories.find((c) => c.id === id)?.short ?? id;

export type Artwork = {
  id: string;
  title: string;
  category: CategoryId;
  description: string;
  image: string;
  width: number;
  height: number;
  featured?: boolean;
};

export const artworks: Artwork[] = [
  {
    id: "rosas-e-estrelas",
    title: "Rosas e Estrelas",
    category: "fullbody",
    description:
      "Uma figura envolta por uma serpente, emergindo de um campo de rosas sob uma explosão de luz estelar.",
    image: rosesStars,
    width: 510,
    height: 686,
    featured: true,
  },
  {
    id: "oculos-e-brilhos",
    title: "Óculos e Brilhos",
    category: "chibi",
    description:
      "Chibi de cabelo turquesa com jaqueta universitária, ajustando os óculos entre nuvens e brilhos.",
    image: chibiGlasses,
    width: 495,
    height: 680,
    featured: true,
  },
  {
    id: "coroa-de-rosas",
    title: "Coroa de Rosas",
    category: "halfbody",
    description: "Meio corpo com coroa de rosas e pétalas ao vento, em tons de vinho e malva.",
    image: roseCrown,
    width: 768,
    height: 1024,
    featured: true,
  },
  {
    id: "folha-de-referencia-lyra",
    title: "Lyra — Folha de Referência",
    category: "fullbody",
    description:
      "Design de personagem com vistas frontal e de costas, expressões e paleta de cores.",
    image: refSheet,
    width: 1344,
    height: 896,
    featured: true,
  },
  {
    id: "bruxinha-estelar",
    title: "Bruxinha Estelar",
    category: "chibi",
    description: "Chibi com chapéu de bruxa e varinha de estrela, em um céu lilás de nuvens.",
    image: chibiWitch,
    width: 768,
    height: 1024,
  },
  {
    id: "abraco-felino",
    title: "Abraço Felino",
    category: "chibi",
    description: "Um abraço apertado em um gatinho preto. Expressão feliz e cachecol vermelho.",
    image: chibiCat,
    width: 768,
    height: 1024,
  },
  {
    id: "capita-noturna",
    title: "Capitã Noturna",
    category: "fullbody",
    description: "Corpo inteiro com sobretudo marinho e botões dourados sob o céu estrelado.",
    image: tealCoat,
    width: 768,
    height: 1152,
  },
  {
    id: "neve-azul",
    title: "Neve Azul",
    category: "icon",
    description: "Ícone de cabelo branco e grampo de estrela, com sorriso tranquilo.",
    image: whiteHairIcon,
    width: 1024,
    height: 1024,
  },
  {
    id: "neko-rosa",
    title: "Neko Rosa",
    category: "icon",
    description: "Ícone com tiara de gatinho, piscadinha e brilho rosado.",
    image: pinkBobIcon,
    width: 1024,
    height: 1024,
  },
  {
    id: "ola-de-fone",
    title: "Olá de Fone",
    category: "halfbody",
    description: "Meio corpo acenando, com jaqueta azul e fones de ouvido.",
    image: headphones,
    width: 768,
    height: 1024,
  },
];

export type ProductStatus = "disponivel" | "reservado" | "vendido";

export const statusLabel: Record<ProductStatus, string> = {
  disponivel: "Disponível",
  reservado: "Reservado",
  vendido: "Vendido",
};

export type Product = {
  slug: string;
  name: string;
  category: string;
  concept: string;
  description: string;
  price: number;
  status: ProductStatus;
  images: string[];
  features: string[];
  includes: string[];
};

export const products: Product[] = [
  {
    slug: "lyra-tecela-de-estrelas",
    name: "Lyra, a Tecelã de Estrelas",
    category: "Original Character",
    concept: "Uma maga silenciosa que borda constelações no próprio manto.",
    description:
      "Design de personagem original completo, pensado para quem procura uma protagonista misteriosa e elegante. O manto violeta com bordados dourados é o centro do design, com uma paleta fria de lavanda e prata.",
    price: 450,
    status: "disponivel",
    images: [refSheet],
    features: ["Vistas frontal e de costas", "Duas expressões", "Paleta de cores definida"],
    includes: [
      "Folha de referência em alta resolução",
      "Arquivo com paleta de cores",
      "Direitos de uso pessoal do personagem",
    ],
  },
  {
    slug: "petala-carmesim",
    name: "Pétala Carmesim",
    category: "Ilustração exclusiva",
    concept: "Uma ilustração única em tons de vinho, rosas e luz suave.",
    description:
      "Ilustração exclusiva em meio corpo, vendida para apenas uma pessoa. Ideal para quem quer uma peça de destaque para coleção ou para dar vida a um personagem.",
    price: 320,
    status: "reservado",
    images: [roseCrown],
    features: ["Meio corpo", "Pintura completa", "Fundo com pétalas"],
    includes: ["Arquivo em alta resolução", "Versão sem fundo", "Exclusividade da obra"],
  },
  {
    slug: "mini-bruxinha-estelar",
    name: "Mini Bruxinha Estelar",
    category: "Personagem chibi",
    concept: "Uma bruxinha fofa com varinha de estrela e muitos laços.",
    description:
      "Personagem chibi original pronta para adoção. Perfeita para avatar, adesivos pessoais ou como mascote.",
    price: 120,
    status: "disponivel",
    images: [chibiWitch],
    features: ["Corpo inteiro chibi", "Pintura com gradientes", "Fundo temático"],
    includes: ["Arquivo em alta resolução", "Versão sem fundo", "Direitos de uso pessoal"],
  },
  {
    slug: "capita-noturna",
    name: "Capitã Noturna",
    category: "Design de personagem completo",
    concept: "Uma capitã confiante que lidera sob o céu da noite.",
    description:
      "Design de personagem completo em corpo inteiro, com roupa detalhada e pose de apresentação.",
    price: 380,
    status: "vendido",
    images: [tealCoat],
    features: ["Corpo inteiro", "Roupa detalhada", "Pose de apresentação"],
    includes: ["Arquivo em alta resolução", "Versão sem fundo"],
  },
  {
    slug: "pacote-expressoes",
    name: "Pacote de Referências: Ícones",
    category: "Pacote de referências visuais",
    concept: "Dois ícones de estilos diferentes para estudo e inspiração.",
    description:
      "Pacote de referências visuais com ícones em estilos distintos de pintura, útil para estudar expressões, cores e enquadramentos.",
    price: 60,
    status: "disponivel",
    images: [whiteHairIcon, pinkBobIcon],
    features: ["Dois ícones", "Estilos de pintura diferentes", "Alta resolução"],
    includes: ["Arquivos em alta resolução", "Uso para estudo pessoal"],
  },
  {
    slug: "concept-ola-de-fone",
    name: "Concept: Olá de Fone",
    category: "Concept art",
    concept: "Um personagem extrovertido de jaqueta e fones de ouvido.",
    description:
      "Concept art em meio corpo de um personagem jovem e cheio de energia, pronta para virar um OC.",
    price: 150,
    status: "disponivel",
    images: [headphones],
    features: ["Meio corpo", "Pintura com sombras suaves", "Fundo com nuvens"],
    includes: ["Arquivo em alta resolução", "Direitos de uso pessoal do personagem"],
  },
];

export type CommissionService = {
  id: string;
  name: string;
  description: string;
  features: string[];
  price: number;
  image: string;
};

export const commissionServices: CommissionService[] = [
  {
    id: "chibi",
    name: "Chibi",
    description: "Seu personagem em versão pequena e fofa, com expressão e pose à sua escolha.",
    features: ["Corpo inteiro", "Fundo simples", "1 personagem"],
    price: 80,
    image: chibiWitch,
  },
  {
    id: "fullbody",
    name: "Pintura básica — Full Body",
    description: "Corpo inteiro com pintura básica e acabamento simplificado.",
    features: ["Corpo inteiro", "Sombreamento básico", "Fundo liso ou gradiente"],
    price: 180,
    image: tealCoat,
  },
  {
    id: "icon",
    name: "Icon",
    description: "Rosto e cabeça em destaque, ideal para foto de perfil.",
    features: ["Cabeça e ombros", "Pintura completa", "Formato quadrado"],
    price: 50,
    image: pinkBobIcon,
  },
  {
    id: "halfbody",
    name: "Half Body",
    description: "Da cintura para cima, com foco em expressão e detalhes de roupa.",
    features: ["Meio corpo", "Pintura completa", "Fundo simples"],
    price: 120,
    image: headphones,
  },
  {
    id: "design",
    name: "Design de personagem personalizado",
    description: "Criação de um personagem do zero a partir da sua ideia.",
    features: ["Vistas frente e costas", "Expressões", "Paleta de cores"],
    price: 350,
    image: refSheet,
  },
  {
    id: "ilustracao",
    name: "Ilustração personalizada",
    description: "Uma cena completa com personagem, cenário e atmosfera.",
    features: ["Composição completa", "Cenário", "Iluminação dramática"],
    price: 400,
    image: rosesStars,
  },
];

export const budgetOptions = [
  "Até R$ 100",
  "R$ 100 – R$ 250",
  "R$ 250 – R$ 500",
  "Acima de R$ 500",
  "Ainda não sei",
];

export type SocialId = "x" | "instagram" | "discord" | "email";

export const socials: {
  id: SocialId;
  name: string;
  handle: string;
  description: string;
  href: string;
}[] = [
  {
    id: "x",
    name: "Twitter / X",
    handle: "@camiscolor",
    description: "Artes novas, esboços e avisos de vagas de commission.",
    href: "https://x.com/",
  },
  {
    id: "instagram",
    name: "Instagram",
    handle: "@camiscolor",
    description: "Galeria completa e bastidores do processo.",
    href: "https://instagram.com/",
  },
  {
    id: "discord",
    name: "Discord",
    handle: "camiscolor",
    description: "Converse direto comigo e acompanhe a comunidade.",
    href: "https://discord.com/",
  },
  {
    id: "email",
    name: "E-mail profissional",
    handle: "contato@camiscolor.art",
    description: "Para encomendas, parcerias e propostas.",
    href: "mailto:contato@camiscolor.art",
  },
];

export const formatPrice = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
