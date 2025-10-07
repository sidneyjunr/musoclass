import { Link, Outlet } from "react-router-dom";

export const Layout = () => {
  return (
    <>
      <header>
        <img src="" alt="" />
        <nav>
            <ul>
                <li><Link to={"/"}>Home</Link></li>
                <li><Link to={"/cadastro"}>Cadastro</Link></li>
                <li><Link to={"/catalogo"}>Catalogo</Link></li>
            </ul>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <footer>
        <h2>MusoClass - Todos os Direitos Reservados - 2025 &copy;</h2>
      </footer>
    </>
  );
};
