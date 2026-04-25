"use client";

import { useUser, SignInButton, SignOutButton } from "@clerk/nextjs";

const HomePage = () => {
  const { isSignedIn } = useUser();

  return (
    <div>
      HomePage

      {!isSignedIn && <SignInButton />}
      {isSignedIn && <SignOutButton />}
    </div>
  );
};

export default HomePage;