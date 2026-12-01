function Home({ voltarInicio, abrirMenu }) {
  return (
    <main className="home-pagina">
      <nav className="home-nav" aria-label="Navegação da Home">
        <button type="button" onClick={voltarInicio}>← Início</button>
        <button type="button" onClick={abrirMenu}>Menu</button>
      </nav>
      <section className="home-hero">
        <span aria-hidden="true">☕</span>
        <h1>Café do Dev</h1>
        <p>Onde o sabor encontra a tecnologia.</p>
      </section>
      <section className="home-card">
        <h2>Nossa história</h2>
        <p>Olá, somos o Café do Dev! Nascemos da união de duas grandes paixões: o café e a tecnologia.</p>
        <p>Nossa cafeteria foi idealizada para representar um ambiente acolhedor, moderno e inovador, onde cada xícara de café acompanha novas ideias, criatividade e conhecimento.</p>
        <p>Mais do que uma cafeteria, somos a representação de um sonho que ganhou vida através da programação.</p>
      </section>
      <section className="home-card">
        <h2>🎓 Sobre o projeto</h2>
        <p>O Café do Dev é um projeto final de conclusão do curso Desenvolvedor de Front-End do Centro de Educação Tecnológica do Amazonas (CETAM), realizado em 2026.</p>
        <p>O projeto foi desenvolvido com o objetivo de aplicar os conhecimentos adquiridos durante o curso, criando um sistema digital para facilitar o atendimento e o gerenciamento de uma cafeteria.</p>
        <p>O sistema reúne cardápio digital, controle de mesas e comandas, registro de pagamentos e gerenciamento de produtos em uma interface integrada.</p>
      </section>
      <section className="home-valores" aria-label="Nossos valores">
        {[["☕", "Qualidade", "Uma experiência acolhedora."], ["💻", "Tecnologia", "Soluções digitais e inovação."], ["🤎", "Dedicação", "Aprendizado e trabalho em equipe."]].map(([icone, titulo, texto]) => (
          <article className="home-card" key={titulo}><span aria-hidden="true">{icone}</span><h2>{titulo}</h2><p>{texto}</p></article>
        ))}
      </section>
      <section className="home-card home-equipe">
        <h2>Nossa equipe</h2>
        <div className="home-integrantes">
          {["Eneis", "Elivane", "Pedro"].map(nome => <div key={nome}><span aria-hidden="true">{nome[0]}</span><strong>{nome}</strong></div>)}
        </div>
        <p>Desenvolvedores Front-End · CETAM 2026</p>
      </section>
      <button className="home-cta" type="button" onClick={abrirMenu}>Conheça nosso cardápio →</button>
      <footer className="home-rodape">Café do Dev © 2026 — Projeto de conclusão de curso.</footer>
    </main>
  );
}
export default Home;
