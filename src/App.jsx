import { useState, useEffect } from "react";
import logoCafe from "./assets/produtos/cafe-dev.png";
import Header from "./components/Header";
import Cardapio from "./components/Cardapio";
import Pedidos from "./components/Pedidos";
import Pagamento from "./components/Pagamento";
import Home from "./components/Home";
import Admin from "./components/Admin";
import { produtos as produtosOriginais } from "./data/produtos";
import "./App.css";

// ==========================================
// CONFIGURAÇÕES DO SISTEMA
// ==========================================

const QUANTIDADE_MESAS = 10;
const CHAVE_STORAGE = "cafe-vasconcelos-mesas";

// Criar uma mesa vazia
function criarMesa(id) {
  return {
    id,
    comandaAtiva: 1,
    comandas: [
      {
        id: 1,
        itens: []
      }
    ]
  };
}

// Criar todas as mesas
function criarMesasIniciais() {
  return Array.from(
    { length: QUANTIDADE_MESAS },
    (_, index) => criarMesa(index + 1)
  );
}

// Recuperar os pedidos salvos
function carregarMesas() {
  try {
    const dados = localStorage.getItem(CHAVE_STORAGE);

    if (dados) {
      const mesasSalvas = JSON.parse(dados);

      if (Array.isArray(mesasSalvas)) {
        return criarMesasIniciais().map(
          (mesa) =>
            mesasSalvas.find(
              (salva) => salva.id === mesa.id
            ) || mesa
        );
      }
    }
  } catch (erro) {
    console.error("Erro ao carregar mesas:", erro);
  }

  return criarMesasIniciais();
}

// Calcular o valor dos produtos
function calcularTotal(itens) {
  return itens.reduce(
    (soma, produto) => soma + produto.preco,
    0
  );
}

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

function App() {
  // Exibe a janela de boas-vindas ao abrir a página.
  const [boasVindas, setBoasVindas] = useState(true);
  const [adminAberto, setAdminAberto] = useState(false);
  const [homeAberta, setHomeAberta] = useState(false);
  const [produtos, setProdutos] = useState(() => {
    try {
      const dados = JSON.parse(localStorage.getItem("cafe-dev-produtos"));
      if (Array.isArray(dados)) return dados;
    } catch (erro) { console.error(erro); }
    return produtosOriginais;
  });

  // Salva antes de atualizar a interface, evitando perda silenciosa por falta de espaço.
  function salvarProdutos(lista) {
    try {
      localStorage.setItem("cafe-dev-produtos", JSON.stringify(lista));
      setProdutos(lista);
      return true;
    } catch (erro) {
      alert("Não foi possível salvar. Tente usar uma foto menor.");
      return false;
    }
  }
  function adicionarProduto(produto) {
    return salvarProdutos([...produtos, { ...produto, id: crypto.randomUUID() }]);
  }
  function alternarDisponibilidade(id) {
    salvarProdutos(produtos.map(p => p.id === id ? { ...p, disponivel: p.disponivel === false } : p));
  }
  function removerProduto(id) {
    if (confirm("Remover este produto do cardápio?")) salvarProdutos(produtos.filter(p => p.id !== id));
  }
  function restaurarPadrao() {
    if (confirm("Restaurar o cardápio original? As alterações nos produtos serão perdidas.")) salvarProdutos(produtosOriginais);
  }

  useEffect(() => {
    if (!boasVindas) return;
    const anterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = anterior; };
  }, [boasVindas]);

  // Armazenamento das mesas
  const [mesas, setMesas] = useState(carregarMesas);

  // Mesa selecionada
  const [mesaAtiva, setMesaAtiva] = useState(1);

  // Controla a abertura da janela de pagamento
  const [pagamentoAberto, setPagamentoAberto] =
    useState(false);

  // Salvar automaticamente as mesas
  useEffect(() => {
    try {
      localStorage.setItem(
        CHAVE_STORAGE,
        JSON.stringify(mesas)
      );
    } catch (erro) {
      console.error("Erro ao salvar mesas:", erro);
    }
  }, [mesas]);

  // ==========================================
  // IDENTIFICAR MESA E COMANDA
  // ==========================================

  const mesaAtual = mesas.find(
    (mesa) => mesa.id === mesaAtiva
  );

  const comandaAtiva = mesaAtual.comandaAtiva;

  const comandaAtual = mesaAtual.comandas.find(
    (comanda) => comanda.id === comandaAtiva
  );

  const pedido = comandaAtual?.itens || [];

  // ==========================================
  // SELECIONAR MESA
  // ==========================================

  function selecionarMesa(id) {
    setMesaAtiva(id);
  }

  // ==========================================
  // SELECIONAR COMANDA
  // ==========================================

  function selecionarComanda(id) {
    setMesas((mesasAtuais) =>
      mesasAtuais.map((mesa) =>
        mesa.id === mesaAtiva
          ? {
              ...mesa,
              comandaAtiva: id
            }
          : mesa
      )
    );
  }

  // ==========================================
  // CRIAR NOVA COMANDA
  // ==========================================

  function criarComanda() {
    setMesas((mesasAtuais) =>
      mesasAtuais.map((mesa) => {

        if (mesa.id !== mesaAtiva) {
          return mesa;
        }

        const novoId =
          Math.max(
            0,
            ...mesa.comandas.map(
              (comanda) => comanda.id
            ),
            mesa.ultimoNumeroComanda || 0
          ) + 1;

        return {
          ...mesa,
          comandaAtiva: novoId,
          ultimoNumeroComanda: novoId,

          comandas: [
            ...mesa.comandas,
            {
              id: novoId,
              itens: []
            }
          ]
        };
      })
    );
  }

  // ==========================================
  // ATUALIZAR PRODUTOS DA COMANDA
  // ==========================================

  function atualizarComanda(alterarItens) {
    setMesas((mesasAtuais) =>
      mesasAtuais.map((mesa) => {

        if (mesa.id !== mesaAtiva) {
          return mesa;
        }

        return {
          ...mesa,

          comandas: mesa.comandas.map(
            (comanda) =>
              comanda.id === mesa.comandaAtiva
                ? {
                    ...comanda,
                    itens: alterarItens(comanda.itens)
                  }
                : comanda
          )
        };
      })
    );
  }

  // Adicionar produto
  function adicionarItem(produto) {
    atualizarComanda(
      (itens) => [...itens, produto]
    );
  }

  // Remover produto
  function removerItem(index) {
    atualizarComanda(
      (itens) =>
        itens.filter((produto, i) => i !== index)
    );
  }

  // Limpar somente a comanda selecionada
  function limparPedido() {
    atualizarComanda(() => []);
  }

  // ==========================================
  // CALCULAR VALORES
  // ==========================================

  const totalComanda = calcularTotal(pedido);

  const totalMesa = mesaAtual.comandas.reduce(
    (soma, comanda) =>
      soma + calcularTotal(comanda.itens),
    0
  );

  const quantidadeMesa = mesaAtual.comandas.reduce(
    (soma, comanda) =>
      soma + comanda.itens.length,
    0
  );

  // ==========================================
  // ABRIR JANELA DE PAGAMENTO
  // ==========================================

  function mostrarComprovante() {
    if (quantidadeMesa === 0) {
      return;
    }

    setPagamentoAberto(true);
  }

  // ==========================================
  // CONFIRMAR PAGAMENTO
  // ==========================================

  function confirmarPagamento(idsComandas) {

    setMesas((mesasAtuais) =>
      mesasAtuais.map((mesa) => {

        if (mesa.id !== mesaAtiva) {
          return mesa;
        }

        // Remove somente as comandas pagas
        const comandasRestantes =
          mesa.comandas.filter(
            (comanda) =>
              !idsComandas.includes(comanda.id)
          );

        // Verifica se ainda existem pedidos pendentes
        const possuiPedidosPendentes =
          comandasRestantes.some(
            (comanda) => comanda.itens.length > 0
          );

        // Se tudo foi pago, libera a mesa
        if (!possuiPedidosPendentes) {
          return criarMesa(mesa.id);
        }

        // Mantém as comandas que ainda não foram pagas
        return {
          ...mesa,

          ultimoNumeroComanda: Math.max(
            mesa.ultimoNumeroComanda || 0,
            ...mesa.comandas.map((c) => c.id)
          ),

          comandas: comandasRestantes,

          comandaAtiva:
            comandasRestantes.some(
              (c) => c.id === mesa.comandaAtiva
            )
              ? mesa.comandaAtiva
              : comandasRestantes[0].id
        };
      })
    );
  }

  // ==========================================
  // ESTRUTURA PRINCIPAL
  // ==========================================

  // Página institucional independente do atendimento.
  if (homeAberta) {
    return (
      <div className="app">
        <Header />
        <Home voltarInicio={() => { setHomeAberta(false); setBoasVindas(true); }}
          abrirMenu={() => { setHomeAberta(false); setBoasVindas(false); }} />
      </div>
    );
  }

  // Tela administrativa independente do atendimento.
  if (adminAberto) {
    return (
      <div className="app">
        <Header />
        <main className="admin-pagina">
          <nav className="admin-navegacao">
            <button onClick={() => { setAdminAberto(false); setBoasVindas(true); }}>← Início</button>
            <button onClick={() => { setAdminAberto(false); setBoasVindas(false); }}>Voltar ao Menu</button>
          </nav>
          <Admin produtos={produtos} adicionarProduto={adicionarProduto}
            alternarDisponibilidade={alternarDisponibilidade} removerProduto={removerProduto}
            restaurarPadrao={restaurarPadrao} />
        </main>
      </div>
    );
  }

  return (
    <div className="app">

      {boasVindas && (
        <div className="boas-vindas-overlay">
          <section className="boas-vindas-janela" role="dialog"
            aria-modal="true" aria-labelledby="titulo-boas-vindas">
            <img src={logoCafe} alt="" className="boas-vindas-logo" />
            <div className="boas-vindas-texto">
              <h1 id="titulo-boas-vindas">Seja bem-vindo ao Café do Dev</h1>
              <div className="boas-vindas-acoes">
                <button type="button" className="boas-vindas-botao" onClick={() => { setHomeAberta(true); setBoasVindas(false); }}>Home</button>
                <button type="button" autoFocus className="boas-vindas-botao" onClick={() => setBoasVindas(false)}>Menu</button>
                <button type="button" className="boas-vindas-botao boas-vindas-admin" onClick={() => { setAdminAberto(true); setBoasVindas(false); }}>Admin</button>
              </div>
            </div>
          </section>
        </div>
      )}

      <div inert={boasVindas ? true : undefined}>
      <Header />

      <main className="conteudo">

        {/* Cardápio */}
        <Cardapio
          produtos={produtos.filter(p => p.disponivel !== false)}
          adicionarItem={adicionarItem}
        />

        {/* Mesas e comandas */}
        <Pedidos
          mesas={mesas}
          mesaAtiva={mesaAtiva}
          selecionarMesa={selecionarMesa}
          comandas={mesaAtual.comandas}
          comandaAtiva={comandaAtiva}
          selecionarComanda={selecionarComanda}
          criarComanda={criarComanda}
          pedido={pedido}
          removerItem={removerItem}
          limparPedido={limparPedido}
          mostrarComprovante={mostrarComprovante}
          totalComanda={totalComanda}
          totalMesa={totalMesa}
          quantidadeMesa={quantidadeMesa}
        />

      </main>
      </div>

      {/* Janelas flutuantes de pagamento */}
      {pagamentoAberto && (
        <Pagamento
          mesa={mesaAtual}
          fechar={() => setPagamentoAberto(false)}
          confirmarPagamento={confirmarPagamento}
        />
      )}

    </div>
  );
}

export default App;