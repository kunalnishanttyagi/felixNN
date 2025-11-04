import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, Zap, Sparkles } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="w-full py-20 md:py-32 lg:py-40 bg-gradient-to-b from-background to-muted/50">
      {/* Headline Content */}
      <div className="container mx-auto px-4 md:px-6 text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tighter mb-6">
          The Future of Community Knowledge.
        </h1>
        <p className="max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground mb-10">
          A community-driven Q&A platform where users and AI collaborate. Get expert answers, AI-powered summaries, and semantic search all in one place.
        </p>
        <Button size="lg" asChild>
          <Link href="/sign-up">
            Start Learning for Free <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </Button>
      </div>
      
      {/* Visual "Wow" Factor */}
      <div className="container mx-auto px-4 md:px-6 mt-20">
        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 items-center max-w-5xl mx-auto">
          
          {/* Before Card */}
          <Card className="opacity-70">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-2 text-muted-foreground">Traditional Forum</h3>
              <div className="space-y-3">
                <div className="p-3 bg-muted rounded-lg text-sm">
                  <span className="font-bold">User123:</span> How do I optimize a React build?
                </div>
                <div className="p-3 bg-muted/50 rounded-lg text-sm ml-4">
                  <span className="font-bold">DevGuy:</span> You should use code splitting...
                </div>
                <div className="p-3 bg-muted/50 rounded-lg text-sm ml-4">
                  <span className="font-bold">ReactFan:</span> Also, don't forget tree shaking...
                </div>
                <div className="p-3 bg-muted/50 rounded-lg text-sm ml-4">... 23 more replies</div>
              </div>
            </CardContent>
          </Card>

          {/* Arrow in the middle */}
          <Zap className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-10 w-10 text-primary hidden md:block" />

          {/* After Card (Your Platform) */}
          <Card className="border-2 border-primary shadow-lg shadow-primary/20">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-3 text-primary">Your Platform</h3>
              <div className="p-3 bg-primary/10 rounded-lg border border-primary/20">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="h-5 w-5 text-primary" />
                  <h4 className="font-bold">AI Smart Summary</h4>
                </div>
                <p className="text-sm">
                  To optimize a React build, the community recommends focusing on <strong>code splitting</strong>, <strong>tree shaking</strong>, and <strong>lazy loading</strong> components.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}