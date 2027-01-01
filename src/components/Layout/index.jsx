import Header from "../Header";
import Footer from "../Footer";
import BottomTabBar from "../BottomTabBar";

// Estrutura comum das páginas: Header, conteúdo principal, Footer e, no
// celular, a barra de abas.
// As páginas de leitura (Post e Conto) montam a própria estrutura, porque
// escondem Header e Footer no modo leitura e aplicam o tema escolhido.
export default function Layout({ children, className = "" }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main id="conteudo" className={className}>
        {children}
      </main>
      <Footer />
      <BottomTabBar />
    </div>
  );
}
