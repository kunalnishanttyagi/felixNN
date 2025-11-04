import { Users, BrainCircuit, Search } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="w-full py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold">Get Smarter, Faster.</h2>
          <p className="text-lg text-muted-foreground mt-4">
            A simple 3-step process to get the knowledge you need.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          
          <Card className="text-center">
            <CardHeader>
              <Users className="h-10 w-10 text-primary mx-auto mb-4" />
              <CardTitle>1. Ask & Discuss</CardTitle>
              <CardDescription className="pt-2">
                Post your questions and get in-depth answers from a community of experts and enthusiasts.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <BrainCircuit className="h-10 w-10 text-primary mx-auto mb-4" />
              <CardTitle>2. AI Summarizes</CardTitle>
              <CardDescription className="pt-2">
                Our AI reads entire threads and provides a concise, accurate summary of all the key points.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <Search className="h-10 w-10 text-primary mx-auto mb-4" />
              <CardTitle>3. Search & Discover</CardTitle>
              <CardDescription className="pt-2">
                Our AI-powered semantic search understands meaning, not just keywords, to find relevant info instantly.
              </CardDescription>
            </CardHeader>
          </Card>

        </div>
      </div>
    </section>
  );
}