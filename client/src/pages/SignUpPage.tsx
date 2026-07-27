import { SignUp } from "@clerk/react";

export const SignUpPage = () => (
  <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
    <SignUp routing="path" path="/sign-up" signInUrl="/sign-in" forceRedirectUrl="/" />
  </div>
);
