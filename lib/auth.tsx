import { ClerkProvider, ClerkLoaded } from '@clerk/clerk-expo';
import { tokenCache } from './token-cache';
import { ENV } from '@/constants/env';
import React from "react";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider 
      tokenCache={tokenCache} 
      publishableKey={ENV.CLERK_PUBLISHABLE_KEY}
    >
      <ClerkLoaded>
        {children}
      </ClerkLoaded>
    </ClerkProvider>
  );
}