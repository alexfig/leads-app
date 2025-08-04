import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import LeadForm from "@/app/components/LeadForm";

// Mock fetch
global.fetch = jest.fn();

describe("LeadForm", () => {
  beforeEach(() => {
    (global.fetch as jest.Mock).mockClear();
  });

  it("renders all required fields", () => {
    render(<LeadForm />);

    expect(screen.getByPlaceholderText(/first name/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/last name/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/email/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/linkedin/i)).toBeInTheDocument();
    expect(screen.getByDisplayValue(/O-1/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/resume/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/How can we help you?/i)).toBeInTheDocument();
  });

  it("shows validation errors for empty required fields", async () => {
    render(<LeadForm />);

    const submitButton = screen.getByText(/submit application/i);
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/first name is required/i)).toBeInTheDocument();
      expect(screen.getByText(/last name is required/i)).toBeInTheDocument();
      expect(screen.getByText(/invalid email address/i)).toBeInTheDocument();
    });
  });

  it("submits form successfully with valid data", async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ success: true, lead: { id: "123" } }),
    });

    render(<LeadForm />);

    // Fill form fields
    fireEvent.change(screen.getByPlaceholderText(/first name/i), {
      target: { value: "John" },
    });
    fireEvent.change(screen.getByPlaceholderText(/last name/i), {
      target: { value: "Doe" },
    });
    fireEvent.change(screen.getByPlaceholderText(/email/i), {
      target: { value: "john@example.com" },
    });
    fireEvent.change(screen.getByPlaceholderText(/linkedin/i, {}), {
      target: { value: "https://linkedin.com/in/johndoe" },
    });

    // Select visa
    const o1Checkbox = screen.getByDisplayValue(/O-1/i);
    fireEvent.click(o1Checkbox);

    // Add file
    const file = new File(["resume content"], "resume.pdf", {
      type: "application/pdf",
    });
    const fileInput = screen.getByLabelText(/resume/i);
    Object.defineProperty(fileInput, "files", {
      value: [file],
    });
    fireEvent.change(fileInput);

    fireEvent.change(screen.getByLabelText(/How can we help you?/i), {
      target: { value: "test" },
    });

    // Submit form
    const submitButton = screen.getByText(/submit application/i);

    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith("/api/leads", {
        method: "POST",
        body: expect.any(FormData),
      });
    });
  });
});
