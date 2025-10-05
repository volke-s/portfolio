
"use client";

import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FileUp, Loader2, Wand2 } from 'lucide-react';
import { extractSkillsFromPdf } from '@/ai/flows/skills';
import { Skeleton } from './ui/skeleton';

export default function SkillsSection() {
  const [fileName, setFileName] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [skills, setSkills] = useState<string[]>([]);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setIsLoading(true);
      setFileName(file.name);
      setSkills([]);
      const extractedSkills = await extractSkillsFromPdf(file.name);
      setSkills(extractedSkills);
      setIsLoading(false);
    }
  };

  return (
    <section id="skills" className="w-full bg-card py-16 md:py-24 lg:py-32">
      <div className="container grid items-start gap-12 px-4 md:grid-cols-2 md:px-6">
        <div className="space-y-4">
          <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl md:text-5xl">
            AI-Powered Skills Analysis
          </h2>
          <p className="text-muted-foreground md:text-xl/relaxed">
            Upload your resume or CV in PDF format, and our AI will instantly extract and summarize your key skills, offering a quick overview for potential employers.
          </p>
          <div className="mt-6">
            <Button asChild size="lg" className="relative cursor-pointer">
              <div>
                <FileUp className="mr-2 h-5 w-5" />
                Upload Resume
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
          </div>
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wand2 className="h-5 w-5 text-primary" />
              <span>Extracted Skills</span>
            </CardTitle>
            <CardDescription>
              {isLoading ? "Our AI is analyzing your document..." : "A summary of skills identified from your document."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading && (
              <div className="flex flex-wrap gap-2">
                {[...Array(10)].map((_, i) => (
                  <Skeleton key={i} className="h-7 w-24 rounded-full" />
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
              <div className="text-center text-muted-foreground">
                <p>Upload a PDF to see your skills here.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
