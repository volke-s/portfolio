
"use server";

import { z } from "zod";

const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

export async function submitContactForm(prevState: any, formData: FormData) {
  const validatedFields = contactFormSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Please correct the errors below.",
      success: false,
    };
  }

  try {
    // Here you would typically send an email or save to a database.
    // We'll just simulate a success response.
    console.log("Form submitted successfully:", validatedFields.data);
    return {
      message: "Thank you for your message! I'll get back to you soon.",
      success: true,
      resetKey: Date.now().toString(),
    };
  } catch (error) {
    console.error("Form submission error:", error);
    return {
      message: "An unexpected error occurred. Please try again.",
      success: false,
    };
  }
}
