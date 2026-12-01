import { useState, useRef } from "react";

function Admin({ produtos, adicionarProduto, alternarDisponibilidade, removerProduto, restaurarPadrao }) {
  const [nome, setNome] = useState("");
  const [preco, setPreco] = useState("");
  const [categoria, setCategoria] = useState("Cafés");
  const [imagem, setImagem] = useState("");
  const [carregando, setCarregando] = useState(false);
  const leitura = useRef(0);
  const categorias = ["Cafés", "Sanduíches", "Tapiocas", "Cuscuz", "Bolos", "Sobremesas"];

  function handleUploadFoto(evento) {
    const arquivo = evento.target.files[0];
    const versao = ++leitura.current;
    setImagem("");
    setCarregando(false);
    if (!arquivo) return;
    if (!arquivo.type.startsWith("image/") || arquivo.size > 1024 * 1024) {
      alert("Escolha uma imagem de até 1 MB.");
      evento.target.value = "";
      return;
    }
    setCarregando(true);
    const leitor = new FileReader();
    leitor.onload = () => { if (versao === leitura.current) { setImagem(leitor.result); setCarregando(false); } };
    leitor.onerror = () => { if (versao === leitura.current) { setCarregando(false); alert("Não foi possível ler a foto."); } };
    leitor.readAsDataURL(arquivo);
  }
  function handleSalvar(evento) {
    evento.preventDefault();
    const precoNumerico = Number(preco.replace(",", "."));
    if (!nome.trim() || !Number.isFinite(precoNumerico) || precoNumerico <= 0) {
      alert("Preencha o nome e um preço válido!"); return;
    }
    if (carregando) return;
    if (!adicionarProduto({ nome: nome.trim(), preco: precoNumerico, categoria, imagem, disponivel: true })) return;
    setNome(""); setPreco(""); setImagem(""); setCategoria("Cafés"); evento.target.reset();
  }
  function formatarPreco(valor) { return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }); }
  return (
    <section className="admin-painel">
      <div className="admin-topo">
        <div><h2>⚙️ Gerenciar Cardápio</h2><p>Adicione novos itens ou controle o que está disponível hoje.</p></div>
        <button type="button" className="botao-restaurar" onClick={restaurarPadrao}>Restaurar Cardápio Original</button>
      </div>
      <form className="admin-form" onSubmit={handleSalvar}>
        <h3>+ Adicionar Novo Produto</h3>
        <div className="admin-campos">
          <label className="campo">Nome do Produto<input required type="text" placeholder="Ex: Bolo de Tucumã" value={nome} onChange={e => setNome(e.target.value)} /></label>
          <label className="campo">Preço (R$)<input required type="number" step="0.01" min="0.01" placeholder="0,00" value={preco} onChange={e => setPreco(e.target.value)} /></label>
          <label className="campo">Categoria<select value={categoria} onChange={e => setCategoria(e.target.value)}>{categorias.map(cat => <option key={cat}>{cat}</option>)}</select></label>
          <label className="campo">Foto do Produto (até 1 MB)<input type="file" accept="image/*" onChange={handleUploadFoto} /></label>
        </div>
        {imagem && <div className="preview-foto"><span>Pré-visualização:</span><img src={imagem} alt="Prévia" /></div>}
        <button type="submit" disabled={carregando} className="botao-salvar-produto">{carregando ? "Carregando foto..." : "Salvar no Cardápio"}</button>
      </form>
      <div className="admin-lista">
        <h3>Itens Cadastrados ({produtos.length})</h3>
        {produtos.map(produto => {
          const estaDisponivel = produto.disponivel !== false;
          return <div key={produto.id} className={`admin-item ${!estaDisponivel ? "esgotado" : ""}`}>
            <div className="admin-item-info">
              {produto.imagem ? <img src={produto.imagem} alt={produto.nome} /> : <div className="admin-foto-vazia">☕</div>}
              <div><strong>{produto.nome}</strong><span>{formatarPreco(produto.preco)} • {produto.categoria}</span></div>
            </div>
            <div className="admin-item-acoes">
              <button type="button" className={estaDisponivel ? "btn-status ativo" : "btn-status inativo"} onClick={() => alternarDisponibilidade(produto.id)}>{estaDisponivel ? "● Disponível" : "○ Indisponível"}</button>
              <button type="button" className="btn-remover" onClick={() => removerProduto(produto.id)}>Remover</button>
            </div>
          </div>;
        })}
      </div>
    </section>
  );
}
export default Admin;
