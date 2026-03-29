"use server";

import bcrypt from "bcrypt";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { parseAndValidateSignup } from "@/lib/validations/authValidation";

const getFormValue = (formData, fieldName) => {
  const value = formData.get(fieldName);
  return typeof value === "string" ? value : "";
};

const initialSignupState = {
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

export async function signupAction(previousState, formData) {
  const formValues = {
    name: getFormValue(formData, "name"),
    email: getFormValue(formData, "email"),
    password: getFormValue(formData, "password"),
    confirmPassword: getFormValue(formData, "confirmPassword"),
  };

  const validation = parseAndValidateSignup(formValues);

  if (!validation.success) {
    return {
      ...initialSignupState,
      message: "Please fix the highlighted fields and try again.",
      errors: validation.errors,
      values: formValues,
    };
  }

  const { name, email, password } = validation.data;

  try {
    const passwordHash = await bcrypt.hash(password, 12);
    await prisma.user.create({
      data: {
        name,
        email,
        passwordHash,
      },
    });
  } catch (error) {
    const code = error && typeof error === "object" ? error.code : undefined;
    if (code === "P2002") {
      return {
        ...initialSignupState,
        message: "An account with this email already exists.",
        errors: { email: "This email is already registered." },
        values: { ...formValues, password: "", confirmPassword: "" },
      };
    }
    console.error("[auth] signupAction prisma.user.create failed:", error);
    return {
      ...initialSignupState,
      message: "Something went wrong. Please try again in a moment.",
      errors: {},
      values: formValues,
    };
  }

  redirect("/login?registered=1");
}
