import { auth } from "@clerk/nextjs/server";
import { AuthButtons } from "./AuthButtons";

const Navbar = async () => {
  const { userId } = await auth();

  return (
    <header className="border-b border-border/60 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-5">
        <div className="text-lg font-semibold tracking-tight text-foreground">
          Book Talk
        </div>

        <AuthButtons isSignedIn={Boolean(userId)} />
      </div>
    </header>
  );
};

export default Navbar;