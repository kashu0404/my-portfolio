import Nav from "./Nav";
import Footer from "./Footer";

export default function Layout({ children }) {
  return (
    <div className="page">
      <div className="page-inner">
        <Nav />
        {children}
        <Footer />
      </div>
    </div>
  );
}
