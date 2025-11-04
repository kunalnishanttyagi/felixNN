import { CheckCircle2, Search } from 'lucide-react';

export default function FeatureSpotlight() {
  return (
    <section id="features" className="w-full py-20 md:py-32 bg-muted/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Text Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Go Beyond Simple Answers.</h2>
            <p className="text-lg text-muted-foreground mb-8">
              "Perfect" isn't just another forum. It's an intelligent partner. Our AI doesn't just answer—it <strong>tags</strong>, <strong>moderates</strong>, <strong>summarizes</strong>, and <strong>connects</strong> ideas.
            </p>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary" />
                <span className="font-medium">AI Smart Summary:</span> The "TL;DR" for every long discussion.
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary" />
                <span className="font-medium">AI Auto-Answer:</span> Get instant answers for common questions.
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary" />
                <span className="font-medium">AI Semantic Search:</span> Find similar questions and prevent duplicates.
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary" />
                <span className="font-medium">AI Auto-Tagging:</span> Automatically organizes posts for better discovery.
              </li>
            </ul>
          </div>

          {/* Right: Visual (Mockup of Semantic Search) */}
          <div className="bg-background rounded-lg shadow-xl p-6 border">
            <div className="relative">
              <p className="text-sm font-medium mb-2">AI Semantic Search</p>
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Search for 'how to use react hooks in nodejs'..." 
                  className="w-full p-3 pr-10 rounded-md border bg-muted"
                  disabled
                />
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              </div>
              <div className="mt-4 border-t pt-4">
                <p className="text-sm font-medium mb-2 text-primary">Related Questions Found:</p>
                <div className="p-3 bg-primary/10 rounded-md text-sm mb-2">
                  <p className="font-semibold">Understanding React Server Components</p>
                  <p className="text-xs text-primary">Similarity: 92%</p>
                </div>
                <div className="p-3 bg-primary/10 rounded-md text-sm">
                  <p className="font-semibold">Best way to manage state in 2025?</p>
                  <p className="text-xs text-primary">Similarity: 88%</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}