
const imagens = import.meta.glob(
  "../assets/produtos/*",
  {
    eager: true,
    query: "?url",
    import: "default"
  }
);

function foto(nome) {
  return imagens[`../assets/produtos/${nome}`] || "";
}

export const produtos = [
  {
    id: 1,
    nome: "Café",
    preco: 5.00,
    categoria: "Cafés",
    imagem: foto("Café.jpg")
  },
  {
    id: 2,
    nome: "Café com Leite",
    preco: 7.00,
    categoria: "Cafés",
    imagem: foto("CafeComLeite.webp")
  },
  {
    id: 3,
    nome: "Café Cremoso",
    preco: 10.00,
    categoria: "Cafés",
    imagem: foto("cafe-cremosogelado.jpg")
  },
  {
    id: 4,
    nome: "Café Macchiato",
    preco: 12.00,
    categoria: "Cafés",
    imagem: foto("Cafemacchiato.webp")
  },
  {
    id: 5,
    nome: "Cappuccino",
    preco: 12.00,
    categoria: "Cafés",
    imagem: foto("cappuccino.jpg")
  },

  // SANDUÍCHES
  { id: 6, nome: "Pão com Manteiga", preco: 5, categoria: "Sanduíches", imagem: foto("Pao.avif") },
  { id: 7, nome: "Pão com Queijo e Presunto", preco: 9, categoria: "Sanduíches", imagem: foto("paocomqueijoepresunto.jpg") },
  { id: 8, nome: "Pão com Ovo", preco: 8, categoria: "Sanduíches", imagem: foto("paocomovo.avif") },
  { id: 9, nome: "Misto Quente", preco: 10, categoria: "Sanduíches", imagem: foto("misto.jpg") },
  { id: 10, nome: "X Caboquinho", preco: 16, categoria: "Sanduíches", imagem: foto("xcaboquinho.jpg") },
  { id: 11, nome: "Pães de Queijo", preco: 7, categoria: "Sanduíches", imagem: foto("paodequeijo.jpg") },

  // TAPIOCAS
  { id: 12, nome: "Tapioca com Manteiga", preco: 7, categoria: "Tapiocas", imagem: foto("tapioca.jpg") },
  { id: 13, nome: "Tapioca com Queijo", preco: 10, categoria: "Tapiocas", imagem: foto("tapiocacomqueijo.jpg") },
  { id: 14, nome: "Tapioca com Ovo", preco: 10, categoria: "Tapiocas", imagem: foto("tapiocacomovo.jpg") },
  { id: 15, nome: "Tapioca Caboquinha", preco: 15, categoria: "Tapiocas", imagem: foto("tapiocacaboquinha.jpg") },

  // CUSCUZ
  { id: 16, nome: "Cuscuz de Milho", preco: 8, categoria: "Cuscuz", imagem: foto("cuscuzmilho.jpg") },
  { id: 17, nome: "Cuscuz de Carne", preco: 14, categoria: "Cuscuz", imagem: foto("cuscuzdecarne.avif") },

  // BOLOS
  { id: 18, nome: "Bolo de Milho", preco: 7, categoria: "Bolos", imagem: foto("bolodemilho.webp") },
  { id: 19, nome: "Bolo de Trigo", preco: 6, categoria: "Bolos", imagem: foto("bolodetrigo.jpg") },
  { id: 20, nome: "Bolo de Chocolate", preco: 9, categoria: "Bolos", imagem: foto("bolodechocolate.jpg") },
  { id: 21, nome: "Bolo de Cenoura", preco: 8, categoria: "Bolos", imagem: foto("bolodecenoura.jpg") },

  // SOBREMESAS
  { id: 22, nome: "Brownie", preco: 10, categoria: "Sobremesas", imagem: foto("brownie.jpg") },
  { id: 23, nome: "Cookies", preco: 7, categoria: "Sobremesas", imagem: foto("cookies.jpg") },
  { id: 24, nome: "Pudim", preco: 9, categoria: "Sobremesas", imagem: foto("pudim.jpg") }
];