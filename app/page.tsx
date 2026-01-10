"use client"
import HomePage from "./component/HomePage";
import NavBar from "./component/NavBar";

export default function Home() {
  return (
    <>
      {/* hero section start */}
      <header className="relative">
        <NavBar />
        <HomePage />
      </header>
      {/* hero section end */}
    </>
  );
}
