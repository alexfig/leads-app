import { NextRequest, NextResponse } from "next/server";
import { ZodError } from "zod";
import { leadFormSchema } from "@/app/lib/validations";
import {
  saveFile,
  saveLeadToDatabase,
  getLeadsFromDatabase,
} from "@/app/lib/storage";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();

    // Parse form data
    const data = {
      firstName: formData.get("firstName") as string,
      lastName: formData.get("lastName") as string,
      email: formData.get("email") as string,
      linkedin: formData.get("linkedin") as string,
      interestedVisas: JSON.parse(formData.get("interestedVisas") as string),
      resume: formData.get("resume"),
      additionalInfo: formData.get("additionalInfo") as string,
    };

    // Validate data
    const validatedData = leadFormSchema.parse(data);

    // Save resume file
    const { url: resumeUrl, fileName: resumeFileName } = await saveFile(
      validatedData.resume
    );

    // Save lead to database
    const lead = await saveLeadToDatabase({
      firstName: validatedData.firstName,
      lastName: validatedData.lastName,
      email: validatedData.email,
      linkedin: validatedData.linkedin,
      interestedVisas: validatedData.interestedVisas,
      resumeUrl,
      resumeFileName,
      additionalInfo: validatedData.additionalInfo,
    });

    return NextResponse.json({ success: true, lead }, { status: 201 });
  } catch (error) {
    if (isZodError(error)) {
      return NextResponse.json(
        { success: false, errors: error.issues },
        { status: 400 }
      );
    }
    console.error("Server error:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const leads = await getLeadsFromDatabase();
    return NextResponse.json({ success: true, leads });
  } catch (error) {
    console.error("Server error:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}

export function isZodError(error: unknown): error is ZodError {
  if (!(error instanceof Error)) return false;

  if (error instanceof ZodError) return true;
  if (error.constructor.name === "ZodError") return true;
  if ("issues" in error && error.issues instanceof Array) return true;

  return false;
}
