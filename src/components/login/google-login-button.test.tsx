import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";

const signInWithGoogle = vi.fn(() => Promise.resolve());
vi.mock("@/src/lib/auth-actions", () => ({ signInWithGoogle: () => signInWithGoogle() }));

import { GoogleLoginButton } from "@/src/components/login/google-login-button";

describe("GoogleLoginButton (Login FUN_005/008)", () => {
  it("renders the label and triggers sign-in on click", async () => {
    render(<GoogleLoginButton label="LOGIN With Google" />);

    const btn = screen.getByRole("button", { name: /login with google/i });
    expect(btn).toBeInTheDocument();

    fireEvent.click(btn);
    await waitFor(() => expect(signInWithGoogle).toHaveBeenCalledTimes(1));
  });
});
