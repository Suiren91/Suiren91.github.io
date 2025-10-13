import Profile from "./profile"
import Products from "./products"
import Skills from "./skills"

export default function Home() {
  return (
    <div>
      <div className="flex flex-col items-center justify-center w-full h-100 bg-gray-100">
        <h1 className="text-6xl font-bold mb-2">Rento Kunihiro</h1>
        <p className="text-2xl text-gray-400 mb-8">portfolio</p>
      </div>
      <Profile />
      <Products />
      <Skills />
    </div>
  );
}
