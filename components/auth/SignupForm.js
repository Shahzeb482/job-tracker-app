"use client";

import { useActionState, useMemo } from "react";
import { useFormStatus } from "react-dom";
import Link from "next/link";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { signupAction } from "@/lib/actions/auth";

const initialState = {
  success: false,
  message: "",
  errors: {},
  values: {
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  },
};

function FieldError({ message }) {
  if (!message) return null;
  return <p className="text-sm text-red-600">{message}</p>;
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? "Creating account…" : "Create account"}
    </Button>
  );
}

export default function SignupForm() {
  const [state, formAction] = useActionState(signupAction, initialState);

  const mergedValues = useMemo(() => {
    const v = state.values;
    if (v && Object.keys(v).length > 0) {
      return {
        name: v.name ?? "",
        email: v.email ?? "",
        password: v.password ?? "",
        confirmPassword: v.confirmPassword ?? "",
      };
    }
    return initialState.values;
  }, [state.values]);

  const formKey = useMemo(() => JSON.stringify(state.values || {}), [state.values]);

  return (
    <Card className="mx-auto w-full max-w-md space-y-6 p-6 sm:p-8">
      <div className="space-y-1">
        <h1 className="text-xl font-semibold text-slate-900">Create account</h1>
        <p className="text-sm text-slate-600">
          Sign up to save and manage your own job applications.
        </p>
      </div>

      <form key={formKey} action={formAction} className="space-y-4">
        {state.message ? (
          <p
            className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900"
            role="status"
          >
            {state.message}
          </p>
        ) : null}

        <div className="space-y-2">
          <label htmlFor="signup-name" className="text-sm font-medium text-slate-700">
            Name
          </label>
          <Input
            id="signup-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            defaultValue={mergedValues.name}
          />
          <FieldError message={state.errors?.name} />
        </div>

        <div className="space-y-2">
          <label htmlFor="signup-email" className="text-sm font-medium text-slate-700">
            Email
          </label>
          <Input
            id="signup-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            defaultValue={mergedValues.email}
          />
          <FieldError message={state.errors?.email} />
        </div>

        <div className="space-y-2">
          <label htmlFor="signup-password" className="text-sm font-medium text-slate-700">
            Password
          </label>
          <Input
            id="signup-password"
            name="password"
            type="password"
            autoComplete="new-password"
            required
            defaultValue={mergedValues.password}
          />
          <FieldError message={state.errors?.password} />
          <p className="text-xs text-slate-500">At least 8 characters (max 72 for bcrypt).</p>
        </div>

        <div className="space-y-2">
          <label htmlFor="signup-confirm" className="text-sm font-medium text-slate-700">
            Confirm password
          </label>
          <Input
            id="signup-confirm"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            required
            defaultValue={mergedValues.confirmPassword}
          />
          <FieldError message={state.errors?.confirmPassword} />
        </div>

        <SubmitButton />
      </form>

      <p className="text-center text-sm text-slate-600">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-blue-600 hover:text-blue-800">
          Sign in
        </Link>
      </p>
    </Card>
  );
}
