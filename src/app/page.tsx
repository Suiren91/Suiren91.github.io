import Profile from "./profile"
import Products from "./products"
import Skills from "./skills"

export default function Home() {
  return (
    <div>
      <div className="flex flex-col items-center justify-center w-full h-100 bg-gray-100 px-4">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-2 text-center">Rento Kunihiro</h1>
        <p className="text-lg sm:text-xl md:text-2xl text-gray-400 mb-8">portfolio</p>
      </div>
      <Profile />
      <Products />
      <Skills />
    </div>
  );
}
