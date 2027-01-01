import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import PageSkeleton from "./components/PageSkeleton";
import ScrollToTop from "./components/ScrollToTop";
import SearchProvider from "./components/SearchProvider";
import Home from "./routes/Home";

// A Home vem no pacote principal; as outras páginas são baixadas só quando
// visitadas. Assim, quem chega pela Home não baixa o react-markdown.
// Enquanto uma delas carrega, o Header continua no lugar e o conteúdo vira um
// esqueleto, em vez de a tela ficar em branco.
const Post = lazy(() => import("./routes/Post"));
const Posts = lazy(() => import("./routes/Posts"));
const Projects = lazy(() => import("./routes/Projects"));
const ProjectCategory = lazy(() => import("./routes/ProjectCategory"));
const FabularioIndex = lazy(() => import("./routes/FabularioIndex"));
const Conto = lazy(() => import("./routes/Conto"));
const FabularioEntry = lazy(() => import("./routes/FabularioEntry"));
const Changelog = lazy(() => import("./routes/Changelog"));
const Autor = lazy(() => import("./routes/Autor"));
const Estante = lazy(() => import("./routes/Estante"));
const NotFound = lazy(() => import("./routes/NotFound"));

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      {/* A busca abre de qualquer página (atalhos / e Ctrl+K). */}
      <SearchProvider>
        <Suspense
          fallback={
            <Layout>
              <PageSkeleton />
            </Layout>
          }
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/posts" element={<Posts />} />
            <Route path="/posts/:slug" element={<Post />} />
            <Route path="/fabulario" element={<FabularioIndex />} />
            <Route path="/fabulario/:slug" element={<FabularioEntry />} />
            <Route path="/fabulario/:serie/:slug" element={<Conto />} />
            <Route path="/projetos" element={<Projects />} />
            {/* Endereço antigo do Fabulário. Na Vercel, o vercel.json já
              redireciona com 301; aqui cobre a navegação dentro do app. */}
            <Route
              path="/projetos/fabulario"
              element={<Navigate to="/fabulario" replace />}
            />
            <Route path="/projetos/:slug" element={<ProjectCategory />} />
            <Route path="/changelog" element={<Changelog />} />
            <Route path="/autor" element={<Autor />} />
            <Route path="/estante" element={<Estante />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </SearchProvider>
    </BrowserRouter>
  );
}

export default App;
