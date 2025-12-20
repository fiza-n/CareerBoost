import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  Upload, 
  FileText, 
  Briefcase, 
  Sparkles, 
  ArrowRight, 
  ArrowLeft,
  CheckCircle2,
  Loader2,
  Download,
  AlertCircle,
  MessageSquare,
  Target,
  ListChecks
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

type Step = 'cv' | 'job' | 'results';

interface GeneratedContent {
  optimizedCV: string;
  coverLetter: string;
  missingSkills: string[];
  interviewQuestions: { question: string; answer: string }[];
  simplifiedRequirements: string[];
}

// Mock AI responses for demonstration
const mockGeneratedContent: GeneratedContent = {
  optimizedCV: `**MUHAMMAD AHMED**
Software Developer | Lahore, Pakistan
muhammad.ahmed@email.com | +92-300-1234567 | linkedin.com/in/mahmed

**PROFESSIONAL SUMMARY**
Results-driven Software Developer with expertise in React, TypeScript, and Node.js. Passionate about building scalable web applications and delivering exceptional user experiences. Proven ability to collaborate with cross-functional teams and deliver projects on time.

**TECHNICAL SKILLS**
• Frontend: React.js, TypeScript, JavaScript, HTML5, CSS3, Tailwind CSS
• Backend: Node.js, Express.js, REST APIs
• Database: PostgreSQL, MongoDB
• Tools: Git, VS Code, Figma, Jira

**EXPERIENCE**
Junior Software Developer | Tech Solutions Pvt Ltd | 2023 - Present
• Developed responsive web applications using React and TypeScript
• Collaborated with design team to implement pixel-perfect UI components
• Participated in code reviews and improved code quality by 25%

**EDUCATION**
BS Computer Science | LUMS | 2019 - 2023
CGPA: 3.5/4.0

**PROJECTS**
E-commerce Platform | React, Node.js, MongoDB
• Built full-stack e-commerce solution with payment integration
• Implemented user authentication and product management features`,

  coverLetter: `Dear Hiring Manager,

I am writing to express my strong interest in the Software Developer position at your esteemed organization. As a passionate developer with hands-on experience in React, TypeScript, and modern web technologies, I am confident that my skills align perfectly with your requirements.

During my time at Tech Solutions Pvt Ltd, I have successfully developed responsive web applications that serve thousands of users. My experience with React and TypeScript has taught me the importance of writing clean, maintainable code while delivering exceptional user experiences.

What excites me most about this opportunity is the chance to work on challenging projects that make a real impact. I am particularly drawn to your company's commitment to innovation and would love to contribute to your team's success.

I am eager to bring my technical expertise, problem-solving abilities, and collaborative spirit to your organization. I would welcome the opportunity to discuss how my background and skills would be a valuable addition to your team.

Thank you for considering my application. I look forward to hearing from you.

Best regards,
Muhammad Ahmed`,

  missingSkills: [
    'AWS or cloud platform experience - Consider taking AWS Cloud Practitioner certification',
    'Docker and containerization - Try deploying a personal project using Docker',
    'GraphQL - Build a small project using Apollo GraphQL',
    'Testing frameworks (Jest, Cypress) - Add unit tests to your existing projects',
    'CI/CD pipelines - Set up GitHub Actions for your portfolio projects'
  ],

  interviewQuestions: [
    {
      question: 'Can you explain the difference between props and state in React?',
      answer: 'Props are read-only values passed from parent to child components, while state is mutable data managed within a component. Props flow one-way (parent to child), whereas state can be updated using setState or useState hooks, triggering re-renders.'
    },
    {
      question: 'How do you handle API calls in React applications?',
      answer: 'I typically use useEffect hook for data fetching on component mount, combined with useState for loading/error states. For complex apps, I prefer React Query or SWR for caching, automatic refetching, and better error handling.'
    },
    {
      question: 'What is your experience with TypeScript and why is it beneficial?',
      answer: 'TypeScript adds static typing to JavaScript, catching errors at compile time rather than runtime. It improves code quality, enables better IDE support with autocomplete, and makes refactoring safer in large codebases.'
    },
    {
      question: 'Describe a challenging bug you fixed and your approach.',
      answer: 'I encountered a memory leak caused by uncleared setInterval in useEffect. I debugged using React DevTools and Chrome memory profiler, then fixed it by properly cleaning up in the useEffect return function.'
    },
    {
      question: 'How do you ensure your code is maintainable?',
      answer: 'I follow SOLID principles, write descriptive function/variable names, keep functions small and focused, add comments for complex logic, and create reusable components. Regular code reviews also help maintain quality.'
    },
    {
      question: 'What is your approach to responsive design?',
      answer: 'I use mobile-first approach with CSS Flexbox/Grid and Tailwind CSS breakpoints. I test on multiple devices and use browser dev tools to ensure consistent experience across screen sizes.'
    },
    {
      question: 'How do you stay updated with new technologies?',
      answer: 'I follow tech blogs, Twitter developers, and YouTube channels. I regularly explore new tools through side projects and participate in online communities like Dev.to and Reddit programming subreddits.'
    },
    {
      question: 'Explain REST API best practices you follow.',
      answer: 'I use proper HTTP methods (GET, POST, PUT, DELETE), meaningful endpoint naming, appropriate status codes, pagination for large datasets, and consistent error response formats.'
    },
    {
      question: 'What is your experience with version control and Git workflows?',
      answer: 'I use Git daily with feature branches, meaningful commit messages, and pull requests for code review. I am familiar with GitFlow and trunk-based development workflows.'
    },
    {
      question: 'Where do you see yourself in 5 years?',
      answer: 'I aim to grow into a senior developer role, leading technical decisions and mentoring junior developers. I want to deepen my expertise in full-stack development and contribute to impactful projects.'
    }
  ],

  simplifiedRequirements: [
    '2+ years of experience with React.js and JavaScript/TypeScript',
    'Understanding of REST APIs and how to integrate them',
    'Experience with Git version control',
    'Good communication skills for team collaboration',
    'Bachelor\'s degree in Computer Science or related field',
    'Ability to write clean, maintainable code',
    'Problem-solving mindset and attention to detail',
    'Experience with CSS frameworks like Tailwind (preferred)',
    'Knowledge of testing practices (nice to have)',
    'Familiarity with Agile methodology'
  ]
};

export default function NewApplication() {
  const [currentStep, setCurrentStep] = useState<Step>('cv');
  const [cvText, setCvText] = useState('');
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedContent, setGeneratedContent] = useState<GeneratedContent | null>(null);
  const { toast } = useToast();

  const steps: { id: Step; label: string; icon: React.ElementType }[] = [
    { id: 'cv', label: 'Your CV', icon: FileText },
    { id: 'job', label: 'Job Description', icon: Briefcase },
    { id: 'results', label: 'AI Results', icon: Sparkles },
  ];

  const currentStepIndex = steps.findIndex(s => s.id === currentStep);
  const progress = ((currentStepIndex + 1) / steps.length) * 100;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type === 'application/pdf' || 
          file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
        setCvFile(file);
        toast({
          title: 'File uploaded',
          description: `${file.name} has been uploaded successfully.`,
        });
      } else {
        toast({
          variant: 'destructive',
          title: 'Invalid file type',
          description: 'Please upload a PDF or DOCX file.',
        });
      }
    }
  };

  const handleNext = () => {
    if (currentStep === 'cv') {
      if (!cvText && !cvFile) {
        toast({
          variant: 'destructive',
          title: 'CV required',
          description: 'Please upload a file or paste your CV text.',
        });
        return;
      }
      setCurrentStep('job');
    } else if (currentStep === 'job') {
      if (!jobDescription.trim()) {
        toast({
          variant: 'destructive',
          title: 'Job description required',
          description: 'Please paste the job description.',
        });
        return;
      }
      generateContent();
    }
  };

  const handleBack = () => {
    if (currentStep === 'job') setCurrentStep('cv');
    else if (currentStep === 'results') setCurrentStep('job');
  };

  const generateContent = async () => {
    setIsGenerating(true);
    setCurrentStep('results');
    
    // Simulate AI generation delay
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setGeneratedContent(mockGeneratedContent);
    setIsGenerating(false);
    
    toast({
      title: 'Content generated!',
      description: 'Your AI-powered application materials are ready.',
    });
  };

  const downloadAsText = (content: string, filename: string) => {
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container py-8 max-w-4xl">
        {/* Progress Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {steps.map((step, index) => (
              <div 
                key={step.id}
                className={`flex items-center gap-2 ${
                  index <= currentStepIndex ? 'text-primary' : 'text-muted-foreground'
                }`}
              >
                <div className={`h-8 w-8 rounded-full flex items-center justify-center ${
                  index < currentStepIndex 
                    ? 'bg-primary text-primary-foreground' 
                    : index === currentStepIndex
                    ? 'bg-primary/20 text-primary border-2 border-primary'
                    : 'bg-muted text-muted-foreground'
                }`}>
                  {index < currentStepIndex ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : (
                    <step.icon className="h-4 w-4" />
                  )}
                </div>
                <span className="hidden sm:inline text-sm font-medium">{step.label}</span>
              </div>
            ))}
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Step Content */}
        {currentStep === 'cv' && (
          <Card className="animate-fade-in">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                Upload Your CV
              </CardTitle>
              <CardDescription>
                Upload your CV as a PDF/DOCX file or paste the text directly
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors">
                <Input
                  type="file"
                  accept=".pdf,.docx"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="cv-upload"
                />
                <Label htmlFor="cv-upload" className="cursor-pointer">
                  <div className="flex flex-col items-center gap-2">
                    <Upload className="h-10 w-10 text-muted-foreground" />
                    {cvFile ? (
                      <div className="flex items-center gap-2 text-primary">
                        <CheckCircle2 className="h-4 w-4" />
                        <span className="font-medium">{cvFile.name}</span>
                      </div>
                    ) : (
                      <>
                        <span className="font-medium text-foreground">Click to upload</span>
                        <span className="text-sm text-muted-foreground">PDF or DOCX (max 10MB)</span>
                      </>
                    )}
                  </div>
                </Label>
              </div>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-border" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-card px-2 text-muted-foreground">Or paste text</span>
                </div>
              </div>

              <Textarea
                placeholder="Paste your CV content here..."
                value={cvText}
                onChange={(e) => setCvText(e.target.value)}
                className="min-h-[200px] resize-none"
              />

              <div className="flex justify-end">
                <Button onClick={handleNext}>
                  Continue
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {currentStep === 'job' && (
          <Card className="animate-fade-in">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Briefcase className="h-5 w-5 text-primary" />
                Job Description
              </CardTitle>
              <CardDescription>
                Paste the job posting you want to apply for
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <Textarea
                placeholder="Paste the complete job description here..."
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                className="min-h-[300px] resize-none"
              />

              <div className="flex justify-between">
                <Button variant="outline" onClick={handleBack}>
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back
                </Button>
                <Button onClick={handleNext}>
                  Generate with AI
                  <Sparkles className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {currentStep === 'results' && (
          <div className="animate-fade-in">
            {isGenerating ? (
              <Card>
                <CardContent className="py-16 text-center">
                  <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    Generating your application materials...
                  </h3>
                  <p className="text-muted-foreground">
                    Our AI is analyzing your CV and the job description
                  </p>
                </CardContent>
              </Card>
            ) : generatedContent ? (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-display font-bold text-foreground">
                      Your AI-Powered Results
                    </h2>
                    <p className="text-muted-foreground">
                      Review and download your optimized application materials
                    </p>
                  </div>
                  <Button variant="outline" onClick={handleBack}>
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Edit Inputs
                  </Button>
                </div>

                <Tabs defaultValue="cv" className="w-full">
                  <TabsList className="grid w-full grid-cols-5 h-auto">
                    <TabsTrigger value="cv" className="flex flex-col gap-1 py-3">
                      <FileText className="h-4 w-4" />
                      <span className="text-xs">CV</span>
                    </TabsTrigger>
                    <TabsTrigger value="cover" className="flex flex-col gap-1 py-3">
                      <MessageSquare className="h-4 w-4" />
                      <span className="text-xs">Cover Letter</span>
                    </TabsTrigger>
                    <TabsTrigger value="skills" className="flex flex-col gap-1 py-3">
                      <AlertCircle className="h-4 w-4" />
                      <span className="text-xs">Skills Gap</span>
                    </TabsTrigger>
                    <TabsTrigger value="interview" className="flex flex-col gap-1 py-3">
                      <Target className="h-4 w-4" />
                      <span className="text-xs">Interview</span>
                    </TabsTrigger>
                    <TabsTrigger value="requirements" className="flex flex-col gap-1 py-3">
                      <ListChecks className="h-4 w-4" />
                      <span className="text-xs">Requirements</span>
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="cv" className="mt-6">
                    <Card>
                      <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                          <CardTitle>Optimized CV</CardTitle>
                          <CardDescription>
                            Your CV tailored for this specific job
                          </CardDescription>
                        </div>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => downloadAsText(generatedContent.optimizedCV, 'optimized-cv.txt')}
                        >
                          <Download className="mr-2 h-4 w-4" />
                          Download
                        </Button>
                      </CardHeader>
                      <CardContent>
                        <div className="bg-muted/50 rounded-lg p-6 whitespace-pre-wrap font-mono text-sm">
                          {generatedContent.optimizedCV}
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="cover" className="mt-6">
                    <Card>
                      <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                          <CardTitle>Cover Letter</CardTitle>
                          <CardDescription>
                            A professional cover letter for your application
                          </CardDescription>
                        </div>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => downloadAsText(generatedContent.coverLetter, 'cover-letter.txt')}
                        >
                          <Download className="mr-2 h-4 w-4" />
                          Download
                        </Button>
                      </CardHeader>
                      <CardContent>
                        <div className="bg-muted/50 rounded-lg p-6 whitespace-pre-wrap">
                          {generatedContent.coverLetter}
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="skills" className="mt-6">
                    <Card>
                      <CardHeader>
                        <CardTitle>Skills Gap Analysis</CardTitle>
                        <CardDescription>
                          Skills you might want to develop for this role
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-3">
                          {generatedContent.missingSkills.map((skill, index) => (
                            <li key={index} className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                              <AlertCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                              <span className="text-sm">{skill}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="interview" className="mt-6">
                    <Card>
                      <CardHeader>
                        <CardTitle>Interview Questions</CardTitle>
                        <CardDescription>
                          Common questions for this role with sample answers
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {generatedContent.interviewQuestions.map((item, index) => (
                            <div key={index} className="border border-border rounded-lg p-4">
                              <div className="flex items-start gap-3 mb-3">
                                <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                                  <span className="text-xs font-bold text-primary">{index + 1}</span>
                                </div>
                                <p className="font-medium text-foreground">{item.question}</p>
                              </div>
                              <div className="ml-9 p-3 bg-muted/50 rounded-lg">
                                <p className="text-sm text-muted-foreground">{item.answer}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="requirements" className="mt-6">
                    <Card>
                      <CardHeader>
                        <CardTitle>Simplified Requirements</CardTitle>
                        <CardDescription>
                          Key job requirements in easy-to-understand points
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {generatedContent.simplifiedRequirements.map((req, index) => (
                            <li key={index} className="flex items-start gap-3">
                              <CheckCircle2 className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                              <span className="text-sm">{req}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>
              </div>
            ) : null}
          </div>
        )}
      </main>
    </div>
  );
}
