import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-emerald-950 text-white">
      <div className="z-10 max-w-5xl w-full items-center justify-between text-sm lg:flex flex-col text-center space-y-8">
        <h1 className="text-6xl font-extrabold tracking-tight">SmartGov <span className="text-emerald-400">AI</span></h1>
        <p className="text-xl text-emerald-100/80 max-w-2xl">
          The AI-powered Farmer Decision Support System. Instantly analyze your profile against hundreds of schemes to find the optimal financial synergies.
        </p>
        <div className="flex gap-4">
          <Link href="/login">
            <Button size="lg" variant="outline" className="bg-transparent text-white border-white hover:bg-white hover:text-emerald-950">
              Log In
            </Button>
          </Link>
          <Link href="/register">
            <Button size="lg" className="bg-emerald-500 hover:bg-emerald-600 text-white">
              Get Started
            </Button>
          </Link>
        </div>
      </div>
    </main>
  )
}
