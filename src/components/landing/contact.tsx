"use client";

import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Send } from "lucide-react";
import React, { useEffect, useState } from 'react';
import { MagicCard } from "../ui/magic-card";
import { useTheme } from "next-themes";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../ui/card";
import { Label } from "../ui/label";

function ContactFormCard() {
  const { toast } = useToast();
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    toast({
      title: "Message Sent!",
      description: "Thanks for reaching out. I'll get back to you soon.",
    });
    (event.target as HTMLFormElement).reset();
  };

  const cardContent = (
    <form onSubmit={handleSubmit}>
      <CardHeader className="border-border border-b p-4">
        <CardTitle>Send a Message</CardTitle>
        <CardDescription>
          Fill out the form below and I'll get back to you as soon as possible.
        </CardDescription>
      </CardHeader>
      <CardContent className="p-4">
          <div className="grid gap-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" name="name" type="text" placeholder="Your Name" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" placeholder="Your Email" required />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="message">Message</Label>
              <Textarea id="message" name="message" placeholder="Your message..." required className="min-h-[150px]" />
            </div>
          </div>
      </CardContent>
      <CardFooter className="border-border border-t p-4 flex justify-end">
          <Button type="submit" size="default">
          <Send className="mr-2 h-4 w-4" /> Send Message
        </Button>
      </CardFooter>
    </form>
  );

  if (!mounted) {
    return (
      <Card className="w-full">
        {cardContent}
      </Card>
    );
  }

  return (
    <Card className="w-full border-none p-0 shadow-none bg-transparent">
      <MagicCard
        gradientColor={theme === "dark" ? "#262626" : "#D9D9D955"}
        className="p-0"
      >
        {cardContent}
      </MagicCard>
    </Card>
  );
}


export function Contact() {
  return (
    <section id="contact" className="w-full bg-muted/50 py-12 md:py-24">
      <div className="container flex flex-col items-center">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Contact Me</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Have a question or want to work together?
          </p>
        </div>
        <div className="mt-12 w-full max-w-2xl">
          <ContactFormCard />
        </div>
      </div>
    </section>
  );
}
