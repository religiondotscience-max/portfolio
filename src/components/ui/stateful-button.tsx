"use client";
import { cn } from "@/lib/utils";
import React from "react";
import { motion } from "framer-motion";

interface StatefulButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string;
  children: React.ReactNode;
  isPending?: boolean;
  isSuccess?: boolean;
  isError?: boolean;
}

export const StatefulButton = React.forwardRef<
  HTMLButtonElement,
  StatefulButtonProps
>(({ className, children, isPending, isSuccess, isError, ...props }, ref) => {
  return (
    <motion.button
      ref={ref}
      className={cn(
        "relative flex h-10 items-center justify-center overflow-hidden rounded-md bg-primary px-4 py-2 font-medium text-primary-foreground ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
        "min-w-[150px]",
        className
      )}
      {...props}
    >
      <motion.div
        animate={{ y: isPending || isSuccess || isError ? "-150%" : "0%" }}
        transition={{ duration: 0.3 }}
        className="flex items-center gap-2"
      >
        {children}
      </motion.div>
      <motion.div
        animate={{ y: isPending ? "0%" : "150%" }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 flex items-center justify-center gap-2"
      >
        <Loader />
        <span>Analyzing...</span>
      </motion.div>
      <motion.div
        animate={{ y: isSuccess ? "0%" : "150%" }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <CheckIcon />
      </motion.div>
      <motion.div
        animate={{ y: isError ? "0%" : "150%" }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <CrossIcon />
      </motion.div>
    </motion.button>
  );
});
StatefulButton.displayName = "StatefulButton";

const Loader = () => (
  <motion.svg
    animate={{ rotate: 360 }}
    transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-primary-foreground h-4 w-4"
  >
    <path d="M12 3a9 9 0 1 0 9 9" />
  </motion.svg>
);

const CheckIcon = () => (
  <motion.svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-primary-foreground h-6 w-6"
  >
    <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
    <path d="M9 12l2 2l4 -4" />
  </motion.svg>
);

const CrossIcon = () => (
    <motion.svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-primary-foreground h-6 w-6"
    >
        <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
        <path d="m15 9-6 6" />
        <path d="m9 9 6 6" />
    </motion.svg>
)
