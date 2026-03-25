
"use client";

import { personalInfo } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Mail, ThumbsUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import { BackgroundRippleEffect } from '@/components/ui/background-ripple-effect';
import { Spotlight } from '../ui/spotlight';
import { RainbowButton } from '../ui/rainbow-button';
import { MorphingText } from '../ui/morphing-text';
import { useAuth } from '@/hooks/use-auth';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export function Hero() {
  const { user } = useAuth();
  const router = useRouter();
  const [claps, setClaps] = useState(0);
  const [hasClapped, setHasClapped] = useState(false);

  const handleClap = () => {
    if (!user) {
      router.push('/login');
      return;
    }
    if (!hasClapped) {
      setClaps(claps + 1);
      setHasClapped(true);
    }
  };

  return (
    <section id="hero" className="w-full relative overflow-hidden">
      <Spotlight
        className="-top-40 left-0 md:left-60 md:-top-20 pointer-events-none"
      />
      <BackgroundRippleEffect />
      <div className={cn("container relative z-10 py-20 md:py-32")}>
        <div className="text-center">
          <div className="h-40 flex items-center justify-center">
            <MorphingText texts={[personalInfo.name, personalInfo.title]} />
          </div>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            {personalInfo.bio}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4 pointer-events-auto">
            <RainbowButton asChild size="lg">
              <a href={`mailto:${personalInfo.contact.email}`}>
                <Mail className="mr-2 h-4 w-4" /> Get in Touch
              </a>
            </RainbowButton>
            <div className="flex items-center gap-4">
              {personalInfo.contact.social.map((social) => (
                <Button key={social.name} asChild variant="outline" size="icon">
                  <a href={social.url} target="_blank" rel="noopener noreferrer" aria-label={social.name}>
                    <social.icon className="h-5 w-5" />
                  </a>
                </Button>
              ))}
              <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" onClick={handleClap} disabled={hasClapped && user !== null}>
                    <ThumbsUp className="h-5 w-5" />
                </Button>
                <span className="text-lg font-medium">{claps}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
