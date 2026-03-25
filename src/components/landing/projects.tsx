import Image from 'next/image';
import { projects } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { CometCard } from '@/components/ui/comet-card';
import { ArrowUpRight } from 'lucide-react';

export function Projects() {
  const getImage = (id: string) => {
    return PlaceHolderImages.find(img => img.id === id);
  }

  return (
    <section id="projects" className="w-full py-12 md:py-24">
      <div className="container">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Featured Projects</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Here are some of the projects I'm proud of.
          </p>
        </div>
        <div className="mt-12 grid gap-y-16 gap-x-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => {
            const projectImage = getImage(project.image.id);
            return (
              <CometCard key={project.id}>
                <a href={project.liveUrl} target='_blank' rel='noopener noreferrer' className="flex w-full cursor-pointer flex-col items-stretch rounded-[16px] border-0 bg-[#1F2121] p-2 md:p-4" aria-label={`View ${project.title}`}>
                  <div className="mx-2 flex-1">
                    <div className="relative mt-2 aspect-[4/3] w-full">
                      {projectImage && (
                        <Image
                          loading="lazy"
                          className="absolute inset-0 h-full w-full rounded-[16px] bg-[#000000] object-cover"
                          alt={project.title}
                          src={projectImage.imageUrl}
                          fill
                          data-ai-hint={project.image.imageHint}
                        />
                      )}
                    </div>
                  </div>
                  <div className="mt-4 flex flex-col flex-shrink-0 p-4">
                    <h3 className="font-bold text-lg text-white">{project.title}</h3>
                    <p className="mt-2 text-sm text-gray-300 opacity-80 line-clamp-2">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mt-4">
                      {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className='text-xs'>{tag}</Badge>
                      ))}
                    </div>
                  </div>
                   <div className="mt-2 flex flex-shrink-0 items-center justify-between p-4 font-mono text-white">
                      <div className="text-xs">Live Demo</div>
                      <ArrowUpRight className="h-4 w-4" />
                    </div>
                </a>
              </CometCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
