import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function FinalCTA() {
  return (
    <section className="w-full py-20 md:py-32 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tighter mb-6">
          Join the Smartest Community on the Web.
        </h2>
        <p className="max-w-xl mx-auto text-lg md:text-xl text-primary-foreground/80 mb-10">
          Sign up in 30 seconds. Start learning, sharing, and building your reputation today.
        </p>
        <Button size="lg" variant="secondary" asChild>
          <Link href="/sign-up">
            Create Your Free Account
          </Link>
        </Button>
      </div>
    </section>
  );
}