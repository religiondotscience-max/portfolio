"use client";
import React, { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { IconBrandGoogle } from "@tabler/icons-react";
import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";

const signUpSchema = z.object({
  firstname: z.string().min(1, "First name is required"),
  lastname: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export type SignUpForm = z.infer<typeof signUpSchema>;

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export type LoginForm = z.infer<typeof loginSchema>;


export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const { signInWithGoogle, user, signUpWithEmail, signInWithEmail } = useAuth();
  const router = useRouter();

  const loginForm = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const signUpForm = useForm<SignUpForm>({
    resolver: zodResolver(signUpSchema),
    defaultValues: { firstname: "", lastname: "", email: "", password: "" },
  });

  React.useEffect(() => {
    if (user) {
      router.push('/');
    }
  }, [user, router]);

  const handleLogin = (data: LoginForm) => {
    signInWithEmail(data);
  };

  const handleSignUp = (data: SignUpForm) => {
    signUpWithEmail(data);
  };


  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="shadow-input mx-auto w-full max-w-md rounded-2xl bg-white p-4 md:p-8 dark:bg-black">
        <h2 className="text-xl font-bold text-neutral-800 dark:text-neutral-200">
          {isLogin ? "Welcome Back" : "Create an Account"}
        </h2>
        <p className="mt-2 max-w-sm text-sm text-neutral-600 dark:text-neutral-300">
          {isLogin ? "Sign in to continue" : "Sign up to get started"}
        </p>

        {isLogin ? (
          <Form {...loginForm}>
            <form className="my-8" onSubmit={loginForm.handleSubmit(handleLogin)}>
              <FormField
                control={loginForm.control}
                name="email"
                render={({ field }) => (
                  <FormItem className="mb-4">
                    <LabelInputContainer>
                      <Label htmlFor="email">Email Address</Label>
                      <FormControl>
                        <Input id="email" placeholder="projectmayhem@fc.com" type="email" {...field} />
                      </FormControl>
                      <FormMessage />
                    </LabelInputContainer>
                  </FormItem>
                )}
              />
              <FormField
                control={loginForm.control}
                name="password"
                render={({ field }) => (
                  <FormItem className="mb-4">
                    <LabelInputContainer>
                      <Label htmlFor="password">Password</Label>
                      <FormControl>
                        <Input id="password" placeholder="••••••••" type="password" {...field} />
                      </FormControl>
                      <FormMessage />
                    </LabelInputContainer>
                  </FormItem>
                )}
              />
              <button
                className="group/btn relative block h-10 w-full rounded-md bg-gradient-to-br from-black to-neutral-600 font-medium text-white shadow-[0px_1px_0px_0px_#ffffff40_inset,0px_-1px_0px_0px_#ffffff40_inset] dark:bg-zinc-800 dark:from-zinc-900 dark:to-zinc-900 dark:shadow-[0px_1px_0px_0px_#27272a_inset,0px_-1px_0px_0px_#27272a_inset]"
                type="submit"
              >
                Login &rarr;
                <BottomGradient />
              </button>
            </form>
          </Form>
        ) : (
          <Form {...signUpForm}>
            <form className="my-8" onSubmit={signUpForm.handleSubmit(handleSignUp)}>
              <div className="mb-4 flex flex-col space-y-2 md:flex-row md:space-x-2">
                <FormField
                  control={signUpForm.control}
                  name="firstname"
                  render={({ field }) => (
                    <FormItem className="w-full">
                      <LabelInputContainer>
                        <Label htmlFor="firstname">First name</Label>
                        <FormControl>
                          <Input id="firstname" placeholder="Tyler" type="text" {...field} />
                        </FormControl>
                        <FormMessage />
                      </LabelInputContainer>
                    </FormItem>
                  )}
                />
                <FormField
                  control={signUpForm.control}
                  name="lastname"
                  render={({ field }) => (
                    <FormItem className="w-full">
                      <LabelInputContainer>
                        <Label htmlFor="lastname">Last name</Label>
                        <FormControl>
                          <Input id="lastname" placeholder="Durden" type="text" {...field} />
                        </FormControl>
                        <FormMessage />
                      </LabelInputContainer>
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={signUpForm.control}
                name="email"
                render={({ field }) => (
                  <FormItem className="mb-4">
                    <LabelInputContainer>
                      <Label htmlFor="email">Email Address</Label>
                      <FormControl>
                        <Input id="email" placeholder="projectmayhem@fc.com" type="email" {...field} />
                      </FormControl>
                      <FormMessage />
                    </LabelInputContainer>
                  </FormItem>
                )}
              />
              <FormField
                control={signUpForm.control}
                name="password"
                render={({ field }) => (
                  <FormItem className="mb-8">
                     <LabelInputContainer>
                      <Label htmlFor="password">Password</Label>
                      <FormControl>
                        <Input id="password" placeholder="••••••••" type="password" {...field} />
                      </FormControl>
                      <FormMessage />
                    </LabelInputContainer>
                  </FormItem>
                )}
              />

              <button
                className="group/btn relative block h-10 w-full rounded-md bg-gradient-to-br from-black to-neutral-600 font-medium text-white shadow-[0px_1px_0px_0px_#ffffff40_inset,0px_-1px_0px_0px_#ffffff40_inset] dark:bg-zinc-800 dark:from-zinc-900 dark:to-zinc-900 dark:shadow-[0px_1px_0px_0px_#27272a_inset,0px_-1px_0px_0px_#27272a_inset]"
                type="submit"
              >
                Sign up &rarr;
                <BottomGradient />
              </button>
            </form>
          </Form>
        )}

        <div className="my-8 h-[1px] w-full bg-gradient-to-r from-transparent via-neutral-300 to-transparent dark:via-neutral-700" />

        <div className="flex flex-col space-y-4">
          <button
            className="group/btn shadow-input relative flex h-10 w-full items-center justify-start space-x-2 rounded-md bg-gray-50 px-4 font-medium text-black dark:bg-zinc-900 dark:shadow-[0px_0px_1px_1px_#262626]"
            type="button"
            onClick={signInWithGoogle}
          >
            <IconBrandGoogle className="h-4 w-4 text-neutral-800 dark:text-neutral-300" />
            <span className="text-sm text-neutral-700 dark:text-neutral-300">
              Sign in with Google
            </span>
            <BottomGradient />
          </button>
        </div>

        <div className="mt-8 text-center text-sm text-neutral-600 dark:text-neutral-300">
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="ml-2 font-bold text-neutral-800 dark:text-neutral-200"
          >
            {isLogin ? "Sign up" : "Login"}
          </button>
        </div>
      </div>
    </div>
  );
}

const BottomGradient = () => {
  return (
    <>
      <span className="absolute inset-x-0 -bottom-px block h-px w-full bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 transition duration-500 group-hover/btn:opacity-100" />
      <span className="absolute inset-x-10 -bottom-px mx-auto block h-px w-1/2 bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-0 blur-sm transition duration-500 group-hover/btn:opacity-100" />
    </>
  );
};

const LabelInputContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={cn("flex w-full flex-col space-y-2", className)}>
      {children}
    </div>
  );
};
