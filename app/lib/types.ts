export interface Lead {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  linkedin: string;
  interestedVisas: string[];
  resumeUrl?: string;
  resumeFileName?: string;
  additionalInfo: string;
  status: "PENDING" | "REACHED_OUT";
  createdAt: Date;
  updatedAt: Date;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: "admin" | "user";
}

export interface CreateLeadDTO {
  firstName: string;
  lastName: string;
  email: string;
  linkedin: string;
  interestedVisas: string[];
  resumeUrl?: string;
  resumeFileName?: string;
  additionalInfo: string;
}
