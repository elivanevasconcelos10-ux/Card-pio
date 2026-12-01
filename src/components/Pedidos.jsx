function Pedidos({
  mesas,
  mesaAtiva,
  selecionarMesa,
  comandas,
  comandaAtiva,
  selecionarComanda,
  criarComanda,
  pedido,
  removerItem,
  limparPedido,
  mostrarComprovante,
  totalComanda,
  totalMesa,
  quantidadeMesa
}) {

  // Formatar os valores em reais
  function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });
  }

  // Calcular o valor individual de cada comanda
  function calcularTotal(itens) {
    return itens.reduce(
      (soma, produto) => soma + produto.preco,
      0
    );
  }

  // Verificar se a mesa possui pedidos pendentes
  function mesaOcupada(mesa) {
    return mesa.comandas.some(
      (comanda) => comanda.itens.length > 0
    );
  }

  // Formatar o número da mesa
  const numeroMesa = String(mesaAtiva).padStart(2, "0");

  return (
    <section className="pedidos">

      <h2>🛒 Seu Pedido</h2>

      {/* =====================================
          1. SELECIONAR MESA
      ===================================== */}

      <div className="selecao-mesa">

        <label htmlFor="mesa">
          Selecione a mesa do cliente:
        </label>

        <select
          id="mesa"
          className="select-mesa"
          value={mesaAtiva}
          onChange={(evento) =>
            selecionarMesa(Number(evento.target.value))
          }
        >

          {mesas.map((mesa) => (
            <option key={mesa.id} value={mesa.id}>

              Mesa {String(mesa.id).padStart(2, "0")}

              {" — "}

              {mesaOcupada(mesa)
                ? "Ocupada"
                : "Livre"}

            </option>
          ))}

        </select>

      </div>

      {/* =====================================
          2. IDENTIFICAÇÃO DA MESA
      ===================================== */}

      <div className="identificacao-mesa">

        <h3>🍽️ Mesa {numeroMesa}</h3>

        <span
          className={
            quantidadeMesa > 0
              ? "status-mesa ocupada"
              : "status-mesa livre"
          }
        >

          {quantidadeMesa > 0
            ? "● Ocupada"
            : "● Livre"}

        </span>

      </div>

      {/* =====================================
          3. COMANDAS DA MESA
      ===================================== */}

      <h3 className="titulo-comandas">
        Comandas da mesa
      </h3>

      <div className="comandas">

        {comandas.map((comanda) => (

          <button
            type="button"
            key={comanda.id}
            className={`botao-comanda ${
              comandaAtiva === comanda.id
                ? "ativa"
                : ""
            }`}
            onClick={() =>
              selecionarComanda(comanda.id)
            }
            aria-pressed={comandaAtiva === comanda.id}
          >

            Comanda {comanda.id}

            <span className="contador-comanda">
              {comanda.itens.length}
            </span>

          </button>

        ))}

        {/* Abrir uma nova comanda */}

        <button
          type="button"
          className="nova-comanda"
          onClick={criarComanda}
          title="Abrir nova comanda"
          aria-label="Abrir nova comanda"
        >
          +
        </button>

      </div>

      {/* =====================================
          4. COMANDA SELECIONADA
      ===================================== */}

      <div className="identificacao-comanda">

        <h3>Comanda {comandaAtiva}</h3>

        <span className="status-comanda">
          ● Em atendimento
        </span>

      </div>

      {/* =====================================
          5. PRODUTOS DA COMANDA
      ===================================== */}

      {pedido.length === 0 ? (

        <div className="vazio">

          <span className="icone-comanda-vazia">
            🛒
          </span>

          <p>Esta comanda está vazia.</p>

          <p>Escolha algo do cardápio!</p>

        </div>

      ) : (

        <div className="lista-pedidos">

          {pedido.map((produto, index) => (

            <div
              className="item-pedido"
              key={index}
            >

              <span className="nome-item-pedido">
                {produto.nome}
              </span>

              <span className="preco-item-pedido">
                {formatarPreco(produto.preco)}
              </span>

              <button
                type="button"
                className="remover"
                onClick={() => removerItem(index)}
              >
                Remover
              </button>

            </div>

          ))}

        </div>

      )}

      {/* =====================================
          6. SUBTOTAL DA COMANDA
      ===================================== */}

      <div className="resumo-pedido">

        <h3>
          Quantidade de itens: {pedido.length}
        </h3>

        <h2>
          Subtotal: {formatarPreco(totalComanda)}
        </h2>

      </div>

      {/* Limpar somente a comanda selecionada */}

      <button
        type="button"
        className="limpar-comanda"
        onClick={limparPedido}
        disabled={pedido.length === 0}
      >
        🗑️ Limpar Comanda
      </button>

      {/* =====================================
          7. RESUMO DA MESA
      ===================================== */}

      <div className="resumo-mesa">

        <h3>Resumo da Mesa {numeroMesa}</h3>

        {/* Exibir os valores de cada comanda */}

        {comandas.map((comanda) => (

          <div
            className="linha-comanda"
            key={comanda.id}
          >

            <div className="dados-comanda">

              <strong>
                Comanda {comanda.id}
              </strong>

              <small>
                {comanda.itens.length} item(ns)
              </small>

            </div>

            <strong>
              {formatarPreco(
                calcularTotal(comanda.itens)
              )}
            </strong>

          </div>

        ))}

        {/* Quantidade de comandas */}

        <div className="linha-resumo-mesa">

          <span>Comandas abertas:</span>

          <strong>{comandas.length}</strong>

        </div>

        {/* Quantidade total de produtos */}

        <div className="linha-resumo-mesa">

          <span>Total de itens:</span>

          <strong>{quantidadeMesa}</strong>

        </div>

        {/* Valor pendente da mesa */}

        <div className="total-mesa">

          <span>Total pendente da mesa</span>

          <strong>
            {formatarPreco(totalMesa)}
          </strong>

        </div>

        {/* =====================================
            8. ABRIR JANELA DE PAGAMENTO
        ===================================== */}

        <button
          type="button"
          className="finalizar-mesa"
          onClick={mostrarComprovante}
          disabled={quantidadeMesa === 0}
        >

          🧾 Finalizar Mesa {numeroMesa}

        </button>

        <p className="aviso-pagamento">
          Você poderá pagar comandas individuais
          ou o valor total da mesa.
        </p>

      </div>

    </section>
  );
}

export default Pedidos;