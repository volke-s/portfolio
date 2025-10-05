
"use client";

import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FileUp, Wand2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { extractSkillsFromPdf } from '@/ai/flows/skills';
import Header from '@/components/header';
import Footer from '@/components/footer';

export default function CVPage() {
  const [fileName, setFileName] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [skills, setSkills] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.type !== 'application/pdf') {
        setError('Please upload a PDF file.');
        return;
      }
      setIsLoading(true);
      setFileName(file.name);
      setSkills([]);
      setError(null);
      
      try {
        const extractedSkills = await extractSkillsFromPdf(file.name);
        setSkills(extractedSkills);
      } catch (e) {
        setError("An error occurred while analyzing the CV.");
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="flex-1">
        <section id="cv-viewer" className="w-full py-16 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <h1 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl md:text-5xl">
                CV Viewer
              </h1>
              <p className="mt-4 text-muted-foreground md:text-xl/relaxed">
                Upload your CV to see an AI-powered analysis of your skills.
              </p>
            </div>
            <div className="mx-auto mt-12 max-w-4xl">
              <Card>
                <CardHeader>
                  <CardTitle>Upload your CV</CardTitle>
                  <CardDescription>
                    Please upload your CV in PDF format.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col items-center gap-4">
                     <Button asChild size="lg" className="relative cursor-pointer w-full sm:w-auto">
                      <div>
                        <FileUp className="mr-2 h-5 w-5" />
                        Upload CV (PDF)
                        <input
                          type="file"
                          accept=".pdf"
                          onChange={handleFileChange}
                          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                          disabled={isLoading}
                        />
                      </div>
                    </Button>
                    {fileName && !isLoading && <p className="mt-3 text-sm text-muted-foreground">File: {fileName}</p>}
                     {error && <p className="text-sm text-destructive">{error}</p>}
                  </div>
                </CardContent>
              </Card>

              <Card className="mt-8">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Wand2 className="h-5 w-5 text-primary" />
                    <span>Analyzed Skills</span>
                  </CardTitle>
                  <CardDescription>
                    {isLoading ? "Our AI is analyzing your document..." : "Here are the skills identified from your CV."}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {isLoading && (
                    <div className="flex flex-wrap gap-2">
                      {[...Array(12)].map((_, i) => (
                        <Skeleton key={i} className="h-7 w-28 rounded-full" />
                      ))}
                    </div>
                  )}
                  {!isLoading && skills.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {skills.map((skill, index) => (
                        <Badge 
                          key={skill} 
                          variant="default"
                          className="fade-in bg-accent text-accent-foreground hover:bg-accent/80"
                          style={{ animationDelay: `${index * 50}ms`, opacity: 0 }}
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  )}
                  {!isLoading && skills.length === 0 && (
                    <div className="text-center text-muted-foreground py-8">
                      <p>Upload a CV to see your skills displayed here.</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
