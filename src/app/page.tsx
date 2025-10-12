import Image from "next/image";
import Profile from "./profile"
import Products from "./products"
import Skils from "./skils"

export default function Home() {
  return (
    <div>
      <div className="flex flex-col items-center justify-center w-full h-100 bg-gray-100">
        <h1 className="text-6xl font-bold mb-2">Rento Kunihiro</h1>
        <p className="text-2xl text-gray-400 mb-8">portfolio</p>
      </div>
      <Profile />
      <Products />
      <Skils />
    </div>
  );
}
