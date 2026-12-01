import { useState, useEffect, useRef } from "react";

// ==========================================
// COMPONENTE DE PAGAMENTO
// ==========================================

function Pagamento({
  mesa,
  fechar,
  confirmarPagamento
}) {

  // Etapa 1: selecionar comandas
  // Etapa 2: escolher pagamento
  // Etapa 3: pagamento realizado

  const [etapa, setEtapa] = useState(1);

  // Guarda as comandas que possuem produtos
  const [comandas] = useState(() =>
    mesa.comandas.filter(
      (comanda) => comanda.itens.length > 0
    )
  );

  // Começa com todas as comandas selecionadas
  const [selecionadas, setSelecionadas] =
    useState(() =>
      comandas.map((comanda) => comanda.id)
    );

  // Guarda a forma de pagamento escolhida
  const [formaPagamento, setFormaPagamento] =
    useState("");

  // Guarda o valor que foi pago
  const [valorPago, setValorPago] = useState(0);

  // Impede registrar o pagamento duas vezes
  const pagamentoRegistrado = useRef(false);

  // ==========================================
  // BLOQUEAR ROLAGEM DO FUNDO
  // ==========================================

  useEffect(() => {
    const overflowAnterior =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow =
        overflowAnterior;
    };
  }, []);

  // ==========================================
  // FORMATAR PREÇOS
  // ==========================================

  function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });
  }

  // ==========================================
  // CALCULAR TOTAL DE UMA COMANDA
  // ==========================================

  function calcularTotal(itens) {
    return itens.reduce(
      (soma, produto) => soma + produto.preco,
      0
    );
  }

  // Valor total da mesa
  const totalMesa = comandas.reduce(
    (soma, comanda) =>
      soma + calcularTotal(comanda.itens),
    0
  );

  // Valor das comandas selecionadas
  const totalSelecionado = comandas
    .filter(
      (comanda) =>
        selecionadas.includes(comanda.id)
    )
    .reduce(
      (soma, comanda) =>
        soma + calcularTotal(comanda.itens),
      0
    );

  // ==========================================
  // MARCAR OU DESMARCAR UMA COMANDA
  // ==========================================

  function alternarComanda(id) {
    setSelecionadas((atuais) =>
      atuais.includes(id)
        ? atuais.filter((numero) => numero !== id)
        : [...atuais, id]
    );
  }

  // ==========================================
  // SELECIONAR TODAS AS COMANDAS
  // ==========================================

  function selecionarTodas() {
    if (selecionadas.length === comandas.length) {
      setSelecionadas([]);
    } else {
      setSelecionadas(
        comandas.map((comanda) => comanda.id)
      );
    }
  }

  // ==========================================
  // FORMAS DE PAGAMENTO
  // ==========================================

  const formasPagamento = [
    {
      id: 1,
      nome: "Dinheiro",
      icone: "💵"
    },
    {
      id: 2,
      nome: "Cartão de débito",
      icone: "💳"
    },
    {
      id: 3,
      nome: "Cartão de crédito",
      icone: "💳"
    },
    {
      id: 4,
      nome: "Pix",
      icone: "📱"
    }
  ];

  // ==========================================
  // REGISTRAR PAGAMENTO
  // ==========================================

  function efetuarPagamento(forma) {

    if (
      selecionadas.length === 0 ||
      pagamentoRegistrado.current
    ) {
      return;
    }

    pagamentoRegistrado.current = true;

    // Guarda os dados do pagamento
    setFormaPagamento(forma);
    setValorPago(totalSelecionado);

    // Remove somente as comandas selecionadas
    confirmarPagamento(selecionadas);

    // Abre a janela de sucesso
    setEtapa(3);
  }

  // ==========================================
  // ESTRUTURA DAS JANELAS FLUTUANTES
  // ==========================================

  return (

    <div className="modal-overlay">

      <div
        className="modal-pagamento"
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-modal-pagamento"
      >

        {/* Botão para fechar a janela */}
        <button
          type="button"
          className="modal-fechar"
          onClick={fechar}
          aria-label="Fechar janela"
        >
          ×
        </button>

        {/* ==================================
            ETAPA 1 — FECHAMENTO DA MESA
        ================================== */}

        {etapa === 1 && (

          <>

            <div className="modal-cabecalho">

              <span className="modal-icone">
                🧾
              </span>

              <h2 id="titulo-modal-pagamento">
                Fechamento da Mesa
              </h2>

              <p>
                Mesa {String(mesa.id).padStart(2, "0")}
              </p>

            </div>

            <p className="modal-instrucao">
              Selecione as comandas que deseja pagar.
            </p>

            {/* Selecionar todas as comandas */}

            <label className="selecionar-todas">

              <input
                type="checkbox"
                checked={
                  selecionadas.length === comandas.length
                }
                onChange={selecionarTodas}
              />

              Pagar todas as comandas da mesa

            </label>

            {/* Lista das comandas */}

            <div className="modal-lista-comandas">

              {comandas.map((comanda) => (

                <div
                  key={comanda.id}
                  className={
                    `modal-comanda ${
                      selecionadas.includes(comanda.id)
                        ? "selecionada"
                        : ""
                    }`
                  }
                >

                  {/* Identificação da comanda */}

                  <div className="modal-comanda-topo">

                    <label>

                      <input
                        type="checkbox"
                        checked={
                          selecionadas.includes(comanda.id)
                        }
                        onChange={() =>
                          alternarComanda(comanda.id)
                        }
                      />

                      <strong>
                        Comanda {comanda.id}
                      </strong>

                    </label>

                    <strong>
                      {formatarPreco(
                        calcularTotal(comanda.itens)
                      )}
                    </strong>

                  </div>

                  {/* Produtos da comanda */}

                  <div className="modal-produtos">

                    {comanda.itens.map(
                      (produto, index) => (

                        <div
                          className="modal-produto"
                          key={index}
                        >

                          <span>
                            {produto.nome}
                          </span>

                          <span>
                            {formatarPreco(produto.preco)}
                          </span>

                        </div>
                      )
                    )}

                  </div>

                  {/* Subtotal individual */}

                  <div className="modal-subtotal">

                    <span>Subtotal da comanda:</span>

                    <strong>
                      {formatarPreco(
                        calcularTotal(comanda.itens)
                      )}
                    </strong>

                  </div>

                </div>

              ))}

            </div>

            {/* Resumo dos valores */}

            <div className="modal-resumo">

              <div className="modal-linha-total">

                <span>Total da mesa:</span>

                <strong>
                  {formatarPreco(totalMesa)}
                </strong>

              </div>

              <div className="modal-linha-total">

                <span>Comandas selecionadas:</span>

                <strong>
                  {selecionadas.length}
                </strong>

              </div>

              <div className="modal-valor-final">

                <span>Valor a pagar</span>

                <strong>
                  {formatarPreco(totalSelecionado)}
                </strong>

              </div>

            </div>

            <button
              type="button"
              className="modal-botao-principal"
              disabled={selecionadas.length === 0}
              onClick={() => setEtapa(2)}
            >
              Continuar para pagamento →
            </button>

            <button
              type="button"
              className="modal-botao-secundario"
              onClick={fechar}
            >
              Cancelar
            </button>

          </>

        )}

        {/* ==================================
            ETAPA 2 — FORMA DE PAGAMENTO
        ================================== */}

        {etapa === 2 && (

          <>

            <div className="modal-cabecalho">

              <span className="modal-icone">
                💳
              </span>

              <h2 id="titulo-modal-pagamento">
                Forma de Pagamento
              </h2>

              <p>
                Mesa {String(mesa.id).padStart(2, "0")}
              </p>

            </div>

            <div className="pagamento-valor">

              <span>Valor a pagar</span>

              <strong>
                {formatarPreco(totalSelecionado)}
              </strong>

              <small>
                {selecionadas.length} comanda(s)
                selecionada(s)
              </small>

            </div>

            <p className="modal-instrucao">
              Escolha a forma de pagamento:
            </p>

            <div className="formas-pagamento">

              {formasPagamento.map((forma) => (

                <button
                  type="button"
                  key={forma.id}
                  className="opcao-pagamento"
                  onClick={() =>
                    efetuarPagamento(forma.nome)
                  }
                >

                  <span className="pagamento-icone">
                    {forma.icone}
                  </span>

                  <span className="pagamento-nome">
                    {forma.id} — {forma.nome}
                  </span>

                  <span className="pagamento-seta">
                    ›
                  </span>

                </button>

              ))}

            </div>

            <button
              type="button"
              className="modal-botao-secundario"
              onClick={() => setEtapa(1)}
            >
              ← Voltar
            </button>

          </>

        )}

        {/* ==================================
            ETAPA 3 — PAGAMENTO REALIZADO
        ================================== */}

        {etapa === 3 && (

          <div className="pagamento-sucesso">

            <div className="sucesso-circulo">
              ✓
            </div>

            <h2 id="titulo-modal-pagamento">
              Pagamento efetuado com sucesso!
            </h2>

            <div className="sucesso-valor">

              <span>Valor pago</span>

              <strong>
                {formatarPreco(valorPago)}
              </strong>

            </div>

            <div className="sucesso-informacoes">

              <p>
                <strong>Mesa:</strong> {mesa.id}
              </p>

              <p>
                <strong>Forma de pagamento:</strong>
                {" "}{formaPagamento}
              </p>

              <p>
                <strong>Comandas pagas:</strong>
                {" "}{selecionadas.join(", ")}
              </p>

            </div>

            {/* Informa se a mesa foi totalmente paga */}

            {selecionadas.length === comandas.length ? (

              <div className="mensagem-mesa-liberada">
                ✓ Mesa liberada para novos clientes.
              </div>

            ) : (

              <div className="mensagem-saldo">

                Saldo restante da mesa:

                <strong>
                  {formatarPreco(totalMesa - valorPago)}
                </strong>

              </div>

            )}

            <div className="sucesso-agradecimento">

              <h3>Obrigado pela preferência!</h3>

              <p>Volte sempre! ☕</p>

            </div>

            <button
              type="button"
              className="modal-botao-principal"
              onClick={fechar}
            >
              Concluir
            </button>

          </div>

        )}

      </div>

    </div>

  );
}

export default Pagamento;