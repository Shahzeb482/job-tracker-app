"use client";

import { signOut } from "next-auth/react";
import Button from "@/components/ui/Button";

export default function LogoutButton() {
  return (
    <Button
      type="button"
      variant="secondary"
      className="text-sm"
      onClick={() => signOut({ callbackUrl: "/login" })}
    >
      Sign out
    </Button>
  );
}
