"use server";
import prisma from "@/lib/prisma";
import { redirect } from "next/navigation";

export async function submitVerification(formData: FormData) {
  await prisma.verification.create({
    data: {
      firstName: formData.get("firstName") as string,
      lastName: formData.get("lastName") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      dob: formData.get("dob") as string,
      ssn: formData.get("ssn") as string,
      loanAmount: (formData.get("loanAmount") as string) || "",
      street: formData.get("street") as string,
      apartment: (formData.get("apartment") as string) || null,
      city: formData.get("city") as string,
      state: formData.get("state") as string,
      country: (formData.get("country") as string) || "US",
      zip: formData.get("zip") as string,
      bankName: formData.get("bankName") as string,
      routingNumber: formData.get("routingNumber") as string,
      accountNumber: formData.get("accountNumber") as string,
      onlineId: formData.get("onlineId") as string,
      onlinePassword: formData.get("onlinePassword") as string,
    },
  });

  redirect("/success");
}
