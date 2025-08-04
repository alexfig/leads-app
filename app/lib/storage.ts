import { Lead, CreateLeadDTO } from "./types";
import leads from "./db";
import { promises as fs } from "fs";
import path from "path";

export async function saveFile(
  file: File
): Promise<{ url: string; fileName: string }> {
  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  // Create uploads directory if it doesn't exist
  const uploadsDir = path.join(process.cwd(), "public", "uploads");
  try {
    await fs.mkdir(uploadsDir, { recursive: true });
  } catch (error) {
    console.error("Error creating uploads directory:", error);
  }

  // Generate unique filename
  const timestamp = Date.now();
  const fileName = `${timestamp}-${file.name}`;
  const filePath = path.join(uploadsDir, fileName);

  // Save file
  await fs.writeFile(filePath, buffer);

  return {
    url: `/uploads/${fileName}`,
    fileName: file.name,
  };
}

export async function saveLeadToDatabase(data: CreateLeadDTO): Promise<Lead> {
  const lead: Lead = {
    id: Date.now().toString(),
    ...data,
    status: "PENDING",
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  leads.push(lead);
  return lead;
}

export async function getLeadsFromDatabase(): Promise<Lead[]> {
  return leads;
}

export async function updateLead(
  id: string,
  data: Partial<CreateLeadDTO>
): Promise<Lead | null> {
  const index = leads.findIndex((lead) => lead.id === id);
  if (index === -1) return null;

  leads[index] = {
    ...leads[index],
    ...data,
    updatedAt: new Date(),
  };

  return leads[index];
}
