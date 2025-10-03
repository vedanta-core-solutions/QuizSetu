
import Providers from "./provider";
import "./globals.css";
import Footer from "./Components/Footer";
import Header from "./Components/Header";
// import Main from "./Components/Main";
import Navbar from "./Components/Navbar";

export const metadata = {
  title: "QuizSetu",
  description: "A bridge that connect knownledge to success",
  icons :{
    icon: "/logo.png", type: "image/png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  authors :"Vedanta Core <vedantacore@gmail.com",
  license : "MIT",

};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className=""
      >
        <Providers>
        <Header />
        <Navbar />
        <main>
        {children}
       </main>
        <br/>
        <Footer />
        </Providers>
      </body>
    </html>
  );
}
