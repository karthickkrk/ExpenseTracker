import { SignIn } from "@clerk/react";

export const SignInPage = () => (
  <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
    <SignIn routing="path" path="/sign-in" signUpUrl="/sign-up" forceRedirectUrl="/" />
  </div>
);
