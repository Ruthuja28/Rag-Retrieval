import { SignInButton, SignUpButton } from "@clerk/clerk-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  FileText, 
  Search, 
  MessageSquare, 
  Heart, 
  History, 
  Download,
  Brain,
  Zap,
  Shield,
  Users,
  ArrowRight,
  CheckCircle
} from "lucide-react";

export default function Landing() {
  const features = [
    {
      icon: <Search className="h-8 w-8" />,
      title: "Smart Document Search",
      description: "Powerful semantic search across all your PDF documents with AI-powered relevance ranking."
    },
    {
      icon: <MessageSquare className="h-8 w-8" />,
      title: "AI-Powered Q&A",
      description: "Ask questions about your documents and get intelligent answers with source citations."
    },
    {
      icon: <FileText className="h-8 w-8" />,
      title: "PDF Viewer & Analysis",
      description: "View PDFs directly in the browser with integrated summarization and analysis tools."
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Favorites Management",
      description: "Save important documents to your favorites for quick access and organization."
    },
    {
      icon: <History className="h-8 w-8" />,
      title: "Search History",
      description: "Track your search queries and easily revisit previous research sessions."
    },
    {
      icon: <Download className="h-8 w-8" />,
      title: "Document Download",
      description: "Download any document directly from the platform with a single click."
    }
  ];

  const benefits = [
    {
      icon: <Brain className="h-6 w-6 text-primary" />,
      title: "AI-Powered Intelligence",
      description: "Advanced machine learning algorithms understand your documents' content and context."
    },
    {
      icon: <Zap className="h-6 w-6 text-primary" />,
      title: "Lightning Fast",
      description: "Get instant search results and responses powered by optimized vector databases."
    },
    {
      icon: <Shield className="h-6 w-6 text-primary" />,
      title: "Secure & Private",
      description: "Your documents and data are protected with enterprise-grade security measures."
    },
    {
      icon: <Users className="h-6 w-6 text-primary" />,
      title: "User-Friendly",
      description: "Intuitive interface designed for researchers, students, and professionals."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-gradient-to-r from-primary to-accent p-2 rounded-lg">
              <FileText className="h-8 w-8 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">PDF RAG Retrieval</span>
          </div>
          <div className="flex items-center gap-3">
            <SignInButton mode="modal">
              <Button variant="ghost" className="hover:bg-primary/10">Sign In</Button>
            </SignInButton>
            <SignUpButton mode="modal">
              <Button className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90">Get Started</Button>
            </SignUpButton>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 -z-10 h-full w-full bg-background bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="container mx-auto text-center max-w-4xl relative z-10">
          <div className="inline-block px-3 py-1 text-sm font-medium bg-primary/10 text-primary rounded-full mb-6 animate-pulse">
            AI-Powered Document Intelligence
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Your AI-Powered Document Intelligence Platform
          </h1>
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed max-w-3xl mx-auto">
            Transform how you interact with documents. Search, analyze, and get intelligent insights from your PDF collection using advanced AI technology.
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <SignUpButton mode="modal">
              <Button size="lg" className="text-lg px-8 py-3 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                Start Free Today
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </SignUpButton>
            <SignInButton mode="modal">
              <Button variant="outline" size="lg" className="text-lg px-8 py-3 border-2 hover:bg-primary/5 hover:border-primary transition-all duration-300 transform hover:-translate-y-1">
                Sign In
              </Button>
            </SignInButton>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-spacing bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Powerful Features for Document Management
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need to unlock the full potential of your document collection
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="hover-lift border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 bg-card/80 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 rounded-lg bg-primary/10 text-primary">
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-semibold">{feature.title}</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-spacing bg-gradient-to-br from-background to-muted/30">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Why Choose RAG Retrieval?
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Built with cutting-edge AI technology to provide the most intelligent and efficient document management experience.
              </p>
              <div className="space-y-6">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-4 p-4 rounded-lg hover:bg-primary/5 transition-colors duration-300">
                    <div className="p-2 rounded-lg bg-primary/10 mt-1">
                      {benefit.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-2">{benefit.title}</h3>
                      <p className="text-muted-foreground">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative order-1 lg:order-2">
              <div className="absolute -top-6 -right-6 w-full h-full rounded-xl bg-gradient-to-r from-primary/20 to-accent/20 -z-10"></div>
              <Card className="p-8 shadow-2xl border-0 bg-gradient-to-br from-primary/5 to-accent/10 relative overflow-hidden">
                <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.1)_0%,transparent_70%)]"></div>
                <div className="space-y-6 relative z-10">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-full bg-primary/10">
                      <CheckCircle className="h-6 w-6 text-green-500" />
                    </div>
                    <span className="text-lg font-medium">Upload PDF Documents</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-full bg-primary/10">
                      <CheckCircle className="h-6 w-6 text-green-500" />
                    </div>
                    <span className="text-lg font-medium">AI-Powered Search & Analysis</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-full bg-primary/10">
                      <CheckCircle className="h-6 w-6 text-green-500" />
                    </div>
                    <span className="text-lg font-medium">Intelligent Q&A System</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-full bg-primary/10">
                      <CheckCircle className="h-6 w-6 text-green-500" />
                    </div>
                    <span className="text-lg font-medium">Personal History & Favorites</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-full bg-primary/10">
                      <CheckCircle className="h-6 w-6 text-green-500" />
                    </div>
                    <span className="text-lg font-medium">Secure Cloud Storage</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-spacing bg-gradient-to-r from-primary to-accent text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 -z-10 opacity-10">
          <div className="absolute top-0 right-0 w-72 h-72 bg-white rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full translate-y-1/2 -translate-x-1/2"></div>
        </div>
        <div className="container mx-auto text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Transform Your Document Workflow?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join thousands of researchers, students, and professionals who are already using RAG Retrieval to unlock insights from their documents.
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <SignUpButton mode="modal">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-3 bg-white text-primary hover:bg-white/90 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </SignUpButton>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t bg-muted/30">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="bg-gradient-to-r from-primary to-accent p-2 rounded-lg">
              <FileText className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-lg font-semibold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">RAG Retrieval</span>
          </div>
          <p className="text-muted-foreground">
            © 2025 RAG Retrieval. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}