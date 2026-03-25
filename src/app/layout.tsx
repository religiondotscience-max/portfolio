"use client";

import type { Metadata } from 'next';
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from '@/components/theme-provider';
import './globals.css';
import { FloatingDock } from '@/components/ui/floating-dock';
import { Code, GitFork, MessageCircle, Moon, Sun, User, Wand2, X } from 'lucide-react';
import { AnimatedThemeToggler } from '@/components/ui/animated-theme-toggler';
import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { AuthProvider } from '@/hooks/use-auth';

// export const metadata: Metadata = {
//   title: 'Profolio',
//   description: 'A modern portfolio website built with Next.js.',
// };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const navLinks = [
    {
      title: "Projects",
      href: "#projects",
      icon: <Code className="h-full w-full" />,
    },
    {
      title: "Skills",
      href: "#skills",
      icon: <GitFork className="h-full w-full" />,
    },
    {
      title: "Contact",
      href: "#contact",
      icon: <MessageCircle className="h-full w-full" />,
    },
  ];

  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <title>Profolio</title>
        <meta name="description" content="A modern portfolio website built with Next.js." />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;900&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background text-foreground">
        <AuthProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
            storageKey="theme"
          >
            {children}
            <div className={cn("fixed bottom-24 right-10 z-50 md:bottom-10 md:left-1/2 md:right-auto md:-translate-x-1/2")}>
              <FloatingDock 
                items={navLinks} 
              />
            </div>
            <div className="fixed bottom-10 right-10 z-50">
              <AnimatedThemeToggler />
            </div>
            <Toaster />
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
