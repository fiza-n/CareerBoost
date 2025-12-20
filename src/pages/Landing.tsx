import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Header } from '@/components/layout/Header';
import { 
  FileText, 
  Sparkles, 
  Target, 
  MessageSquare, 
  CheckCircle2,
  ArrowRight,
  Upload,
  Zap,
  Award
} from 'lucide-react';

const features = [
  {
    icon: FileText,
    title: 'CV Optimization',
    description: 'Get AI-powered suggestions to tailor your CV perfectly for each job application.',
  },
  {
    icon: Sparkles,
    title: 'Cover Letter Generator',
    description: 'Generate professional, personalized cover letters in seconds.',
  },
  {
    icon: Target,
    title: 'Skills Gap Analysis',
    description: 'Identify missing skills and get actionable advice to bridge the gap.',
  },
  {
    icon: MessageSquare,
    title: 'Interview Prep',
    description: 'Practice with AI-generated interview questions and sample answers.',
  },
];

const steps = [
  {
    icon: Upload,
    title: 'Upload Your CV',
    description: 'Simply upload your existing CV or paste it as text.',
  },
  {
    icon: Target,
    title: 'Add Job Description',
    description: 'Paste the job posting you want to apply for.',
  },
  {
    icon: Zap,
    title: 'Get AI Insights',
    description: 'Receive optimized CV, cover letter, and interview prep instantly.',
  },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden gradient-hero">
        <div className="container py-24 md:py-32">
          <div className="mx-auto max-w-3xl text-center animate-fade-in">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-6">
              <Award className="h-4 w-4" />
              Built for Pakistani Graduates
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight text-foreground mb-6">
              Land Your Dream Job with{' '}
              <span className="text-primary">AI-Powered</span> Applications
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Transform your job applications with intelligent CV optimization, personalized cover letters, 
              and tailored interview preparation—all powered by AI.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/auth?mode=signup">
                <Button size="lg" className="w-full sm:w-auto h-12 px-8 text-base">
                  Start Free Today
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/auth">
                <Button variant="outline" size="lg" className="w-full sm:w-auto h-12 px-8 text-base">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(45%_40%_at_50%_60%,hsl(var(--primary)/0.1),transparent)]" />
      </section>

      {/* Features Section */}
      <section className="py-20 md:py-28">
        <div className="container">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Everything You Need to Succeed
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our AI-powered tools help you create standout applications that get noticed by recruiters.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card 
                key={feature.title} 
                className="group border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-lg"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg text-foreground mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 md:py-28 bg-muted/30">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              How It Works
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Get started in three simple steps and transform your job search.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {steps.map((step, index) => (
              <div key={step.title} className="text-center">
                <div className="relative inline-flex mb-6">
                  <div className="h-16 w-16 rounded-full gradient-primary flex items-center justify-center shadow-lg shadow-primary/20">
                    <step.icon className="h-7 w-7 text-primary-foreground" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 h-8 w-8 rounded-full bg-accent flex items-center justify-center text-accent-foreground font-bold text-sm">
                    {index + 1}
                  </div>
                </div>
                <h3 className="font-semibold text-lg text-foreground mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 md:py-28">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
                Why Fresh Graduates Choose CareerBoost
              </h2>
              <div className="space-y-4">
                {[
                  'Tailored for the Pakistani job market',
                  'AI-powered insights in seconds, not hours',
                  'Professional templates that impress recruiters',
                  'Interview questions based on actual job requirements',
                  'Completely free to get started',
                ].map((benefit) => (
                  <div key={benefit} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                    <span className="text-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Link to="/auth?mode=signup">
                  <Button size="lg">
                    Get Started Now
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square max-w-md mx-auto bg-gradient-to-br from-primary/20 via-accent/10 to-primary/5 rounded-3xl flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="text-6xl font-display font-bold text-primary mb-2">85%</div>
                  <p className="text-muted-foreground">of users report better interview callbacks</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28 gradient-primary">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground mb-4">
            Ready to Boost Your Career?
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Join thousands of Pakistani graduates who are landing their dream jobs with AI-powered applications.
          </p>
          <Link to="/auth?mode=signup">
            <Button size="lg" variant="secondary" className="h-12 px-8 text-base">
              Create Free Account
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border">
        <div className="container text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} CareerBoost. Built with ❤️ for Pakistani graduates.</p>
        </div>
      </footer>
    </div>
  );
}
