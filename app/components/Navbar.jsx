import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { BrainCircuit } from 'lucide-react'; // Icon for logo

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-14 max-w-screen-2xl items-center justify-between px-4 md:px-6">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold">
          <BrainCircuit className="h-6 w-6 text-primary" />
          <span>Perfect</span>
        </Link>
        
        {/* Nav Links */}
        <nav className="hidden md:flex gap-6 text-sm font-medium">
          <Link href="#how-it-works" className="text-muted-foreground transition-colors hover:text-foreground">
            How it Works
          </Link>
          <Link href="#features" className="text-muted-foreground transition-colors hover:text-foreground">
            AI Features
          </Link>
          <Link href="#about" className="text-muted-foreground transition-colors hover:text-foreground">
            About
          </Link>
        </nav>
        
        {/* Auth Buttons */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/sign-in">Sign In</Link>
          </Button>
          <Button asChild>
            <Link href="/sign-up">Get Started for Free</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}