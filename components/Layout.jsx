import { Sora } from "next/font/google";
import Head from "next/head";
import { usePathname } from "next/navigation";

import Header from "../components/Header";
import Nav from "../components/Nav";
import TopLeftImg from "../components/TopLeftImg";
import ParticlesContainer from "../components/ParticlesContainer";

// setup font
const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
});

const Layout = ({ children }) => {
  const pathname = usePathname();

  return (
    <main
      className={`page bg-site text-white bg-cover bg-no-repeat ${sora.variable} font-sora relative`}
    >
      {/* metadata */}
      <Head>
        <title>Maham Ali | Portfolio</title>
        <meta
          name="description"
          content="Maham Ali is a MERN Stack & Full-stack web developer with a background in education and design."
        />
        <meta
          name="keywords"
          content="react, next, nextjs, html, css, javascript, js, modern-ui, modern-ux, portfolio, framer-motion, 3d-website, particle-effect, mern stack"
        />
        <meta name="author" content="Maham Ali" />
        <meta name="theme-color" content="#f13024" />
      </Head>

      {pathname !== "/contact" && <ParticlesContainer />}
      <TopLeftImg />
      <Nav />
      <Header />

      {/* main content */}
      {children}
    </main>
  );
};

export default Layout;
