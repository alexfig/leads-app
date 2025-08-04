import { Lead } from "./types";

//In-memory storage for demo purposes
const leads = Array.from<never, Lead>({ length: 35 }, (_, i) => ({
  id: `${i + 1}`,
  firstName: `First${i + 1}`,
  lastName: `Last${i + 1}`,
  email: `user${i + 1}@example.com`,
  linkedin: `https://linkedin.com/in/user${i + 1}`,
  interestedVisas: ["O-1"],
  additionalInfo: "Test",
  status: i % 3 === 0 ? "REACHED_OUT" : "PENDING",
  createdAt: new Date(`2024-01-${(i % 30) + 1}`),
  updatedAt: new Date(`2024-01-${(i % 30) + 1}`),
}));

export default leads;
