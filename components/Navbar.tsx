import Link from "next/link";

export default function Navbar(){

 return (
  <nav className="w-full bg-black text-white px-8 py-4 flex justify-between">

    <h1 className="font-bold text-xl">
      PrepWise AI 🚀
    </h1>

    <div className="flex gap-6">

      <Link href="/" className="hover:text-blue-400">
        Home
      </Link>

      <Link href="/plans" className="hover:text-blue-400">
        Plans
      </Link>

    </div>

  </nav>
 )
}