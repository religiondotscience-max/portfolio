import { skills } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Code, Server, Wrench } from 'lucide-react';

const skillCategories = [
  { name: 'Frontend', icon: Code, skills: skills.frontend },
  { name: 'Backend', icon: Server, skills: skills.backend },
  { name: 'Tools & Platforms', icon: Wrench, skills: skills.tools },
];

export function Skills() {
  return (
    <section id="skills" className="w-full bg-muted/50 py-12 md:py-24">
      <div className="container">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Technical Skills</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            A selection of my technical skills and tools I work with.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {skillCategories.map((category) => (
            <Card key={category.name}>
              <CardHeader className="flex flex-row items-center gap-4">
                <category.icon className="h-8 w-8 text-primary" />
                <CardTitle>{category.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <Badge key={skill} variant="outline" className="text-sm font-medium">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
