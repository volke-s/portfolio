
"use server";

// Mock AI flow for skill extraction
export async function extractSkillsFromPdf(fileName: string): Promise<string[]> {
  console.log(`AI processing for: ${fileName}`);
  // Simulate network delay and AI processing time
  await new Promise(resolve => setTimeout(resolve, 2500));

  // In a real application, this would use a Genkit tool to query a skills database
  // based on the content of the PDF. Here, we return a hardcoded list of skills.
  const skills = [
    'TypeScript',
    'React',
    'Next.js',
    'Tailwind CSS',
    'Node.js',
    'UI/UX Design',
    'Figma',
    'Project Management',
    'Agile Methodologies',
    'Server Components',
    'GenAI Integration',
    'REST APIs',
    'GraphQL'
  ];

  return skills;
}
