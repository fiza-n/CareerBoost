import { Header } from '@/components/layout/Header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { FileText, PlusCircle, Calendar, Building } from 'lucide-react';

export default function History() {
  // Mock empty state - will be connected to database later
  const applications: any[] = [];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-display font-bold text-foreground mb-2">
              Application History
            </h1>
            <p className="text-muted-foreground">
              View and manage all your past job applications
            </p>
          </div>
          <Link to="/new-application">
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              New Application
            </Button>
          </Link>
        </div>

        {applications.length === 0 ? (
          <Card className="border-dashed border-2 border-border">
            <CardContent className="py-16 text-center">
              <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                <FileText className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                No applications yet
              </h3>
              <p className="text-muted-foreground mb-6 max-w-sm mx-auto">
                Start your first AI-powered job application and see the magic happen!
              </p>
              <Link to="/new-application">
                <Button>
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Create Your First Application
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {applications.map((app) => (
              <Card key={app.id} className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{app.jobTitle}</CardTitle>
                      <CardDescription className="flex items-center gap-2 mt-1">
                        <Building className="h-4 w-4" />
                        {app.company}
                      </CardDescription>
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4 mr-1" />
                      {app.date}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
