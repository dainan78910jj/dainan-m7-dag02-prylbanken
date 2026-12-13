// Steg 6 · Layout = sidans ram.
// UPPGIFT: Returnera ett fragment med <Header />, <main id="start"> som innehåller children, och <Footer />.
import type { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";

type LayoutProps = {
  children: ReactNode;
};

export default function Layout({ children }: LayoutProps) {
  return (
    <div>
      <Header />
      <main id="start">{children}</main>
      <Footer />
    </div>
  );
}
