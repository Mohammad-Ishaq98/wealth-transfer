"use client"
import Footer from "./component/Footer";
import HomePage from "./component/HomePage";
import NavBar from "./component/NavBar";

export default function Home() {
  return (
    <>
      {/* hero section start */}
      <header className="relative">
        <NavBar />
        <HomePage />
        <Footer />
      </header>
      {/* hero section end */}
    </>
  );
}
