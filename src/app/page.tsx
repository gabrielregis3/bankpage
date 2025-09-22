import { Header } from "./components/Header";
import { About } from "./components/About";
import { Features } from "./components/Features";
import { Footer } from "./components/Footer";
import { Services } from "./components/Services";

export default function Home() {
  return (
    <main>
      <Header />
      <About />
      <Features />
      <Services />
      <Footer />
    </main>
  );
}
