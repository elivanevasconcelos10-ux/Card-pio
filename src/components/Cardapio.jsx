
import { useState } from "react";

function Cardapio({ produtos, adicionarItem }) {
  const [categoriaAtiva, setCategoriaAtiva] = useState("Todos");

  const categorias = [
    "Todos",
    "Cafés",
    "Sanduíches",
    "Tapiocas",
    "Cuscuz",
    "Bolos",
    "Sobremesas"
  ];

  const produtosFiltrados =
    categoriaAtiva === "Todos"
      ? produtos
      : produtos.filter(
          (produto) => produto.categoria === categoriaAtiva
        );

  function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });
  }

  return (
    <section className="cardapio">
      <h2>☕ Nosso Cardápio</h2>
      <p>Escolha seus produtos favoritos!
      </p>

      <div className="categorias">
        {categorias.map((categoria) => (
          <button
            key={categoria}
            type="button"
            className={
              categoriaAtiva === categoria
                ? "categoria ativa"
                : "categoria"
            }
            onClick={() => setCategoriaAtiva(categoria)}
          >
            {categoria}
          </button>
        ))}
      </div>

      <div className="lista-produtos">
        {produtosFiltrados.map((produto) => (
          <div className="produto" key={produto.id}>

            <div className="produto-imagem">
              {produto.imagem ? (
                <img
                  src={produto.imagem}
                  alt={produto.nome}
                  className="foto-produto"
                  loading="lazy"
                />
              ) : (
                <div className="foto-placeholder">☕</div>
              )}
            </div>

            <h3>{produto.nome}</h3>

            <p className="preco-produto">
              {formatarPreco(produto.preco)}
            </p>

            <button
              type="button"
              className="botao-adicionar"
              onClick={() => adicionarItem(produto)}
            >
              + Adicionar
            </button>

          </div>
        ))}
      </div>

      {produtosFiltrados.length === 0 && (
        <p className="sem-produtos">
          Nenhum produto encontrado.
        </p>
      )}
    </section>
  );
}

export default Cardapio;
