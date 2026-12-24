import "./globals.css";
import { ShopProvider } from "../context/ShopContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
  title: "ShopSphere | Discover Your Style",
  description: "A modern frontend-only shopping experience."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ShopProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ShopProvider>
      </body>
    </html>
  );
}