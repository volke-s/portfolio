
"use client";

import { useState, useEffect } from 'react';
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
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);

  useEffect(() => {
    // Clean up the object URL when the component unmounts or the URL changes
    return () => {
      if (pdfUrl) {
        URL.revokeObjectURL(pdfUrl);
      }
    };
  }, [pdfUrl]);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.type !== 'application/pdf') {
        setError('Please upload a PDF file.');
        setPdfUrl(null);
        setFileName(null);
        setSkills([]);
        return;
      }
      
      setIsLoading(true);
      setFileName(file.name);
      setSkills([]);
      setError(null);

      // Create a URL for the PDF to display it
      const objectUrl = URL.createObjectURL(file);
      setPdfUrl(objectUrl);
      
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
                Upload your CV to see an AI-powered analysis of your skills alongside your document.
              </p>
            </div>
            
            <div className="mx-auto mt-8 max-w-lg">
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
                            {fileName ? "Upload New CV" : "Upload CV (PDF)"}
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
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
              <div className="flex flex-col gap-8">
                <Card className="flex-1">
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
                    {!isLoading && !error && skills.length === 0 && (
                      <div className="text-center text-muted-foreground py-8">
                        <p>Upload a CV to see your skills displayed here.</p>
                      </div>
                    )}
                     {error && !isLoading && (
                      <div className="text-center text-destructive py-8">
                        <p>{error}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>

              <div className="flex-1">
                <Card className="h-full">
                  <CardHeader>
                    <CardTitle>CV Preview</CardTitle>
                    <CardDescription>
                       {fileName ? `Viewing: ${fileName}` : 'Your uploaded PDF will be displayed here.'}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="h-[calc(100%-78px)]">
                    {pdfUrl ? (
                      <iframe src={pdfUrl} className="h-full w-full rounded-md border" title="CV Preview"></iframe>
                    ) : (
                      <div className="flex h-full items-center justify-center rounded-md border border-dashed bg-muted/50">
                        <p className="text-muted-foreground">Upload a PDF to preview</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
