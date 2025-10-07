import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Home } from "./pages/Home";
import { Page404 } from "./pages/Page404";
import { Cadastro } from "./pages/Cadastro";
import { Catalogo } from "./pages/Catalogo";
import { Layout } from "./Layout";
import { GlobalStyles } from "./util/GlobalStyles";

function App() {
  return (
    <>
      <BrowserRouter>
        <GlobalStyles/>
          <Routes>
            <Route path="/" element={<Layout/>  }>
              <Route index element={<Home />} />
              <Route path="*" element={<Page404 />} />
              <Route path="cadastro" element={<Cadastro />} />
              <Route path="catalogo" element={<Catalogo />} />
            </Route>
          </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
