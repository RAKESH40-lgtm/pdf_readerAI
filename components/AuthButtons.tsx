"use client";

import { SignIn, SignUp, UserButton } from "@clerk/nextjs";
import { X } from "lucide-react";
import { useState } from "react";

type AuthModalType = "sign-in" | "sign-up" | null;

export function AuthButtons({ isSignedIn }: { isSignedIn: boolean }) {
  const [activeModal, setActiveModal] = useState<AuthModalType>(null);

  if (isSignedIn) {
    return <UserButton afterSignOutUrl="/" />;
  }

  return (
    <>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setActiveModal("sign-in")}
          className="rounded-md border border-input bg-background px-3 py-2 text-sm font-medium text-foreground shadow-sm transition-colors hover:bg-accent"
        >
          Sign in
        </button>
        <button
          type="button"
          onClick={() => setActiveModal("sign-up")}
          className="rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90"
        >
          Sign up
        </button>
      </div>

      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 sm:p-5">
          <div className="relative w-full max-w-[440px] overflow-hidden rounded-2xl border border-border/70 bg-background shadow-2xl">
            <button
              type="button"
              aria-label="Close auth modal"
              onClick={() => setActiveModal(null)}
              className="absolute right-3 top-3 z-10 rounded-full p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="max-h-[85vh] overflow-y-auto px-3 py-5 sm:px-5">
              {activeModal === "sign-in" ? (
                <SignIn
                  routing="hash"
                  forceRedirectUrl="/"
                  signUpUrl="#"
                  appearance={{ variables: { colorPrimary: "#2563eb" } }}
                />
              ) : (
                <SignUp
                  routing="hash"
                  forceRedirectUrl="/"
                  signInUrl="#"
                  appearance={{ variables: { colorPrimary: "#2563eb" } }}
                />
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
