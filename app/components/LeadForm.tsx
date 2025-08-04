"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { leadFormSchema, LeadFormData } from "@/app/lib/validations";
import ConfirmationModal from "./ConfirmationModal";

const VISA_OPTIONS = ["O-1", "EB-1A", "EB-2NIW", "I don't know"];

export default function LeadForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    reset,
  } = useForm<LeadFormData>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: {
      interestedVisas: [],
    },
  });

  const onSubmit = async (data: LeadFormData) => {
    setIsSubmitting(true);
    setSubmitError(null);

    const formData = new FormData();
    formData.append("firstName", data.firstName);
    formData.append("lastName", data.lastName);
    formData.append("email", data.email);
    formData.append("linkedin", data.linkedin);
    formData.append("interestedVisas", JSON.stringify(data.interestedVisas));
    formData.append("resume", data.resume);
    formData.append("additionalInfo", data.additionalInfo);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (response.ok) {
        setShowConfirmation(true);
        reset();
      } else {
        setSubmitError(
          result.message || "Something went wrong. Please try again."
        );
      }
    } catch (error) {
      console.error("Network error:", error);
      setSubmitError(
        "Network error. Please check your connection and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} className="w-full space-y-6">
        {submitError && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            {submitError}
          </div>
        )}

        <div>
          <input
            {...register("firstName")}
            type="text"
            id="firstName"
            placeholder="First Name"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg "
          />
          {errors.firstName && (
            <p className="mt-1 text-sm text-red-600">
              {errors.firstName.message}
            </p>
          )}
        </div>

        <div>
          <input
            {...register("lastName")}
            type="text"
            id="lastName"
            placeholder="Last Name"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg "
          />
          {errors.lastName && (
            <p className="mt-1 text-sm text-red-600">
              {errors.lastName.message}
            </p>
          )}
        </div>

        <div>
          <input
            {...register("email")}
            type="email"
            id="email"
            placeholder="Email"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg "
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
          )}
        </div>

        <div>
          <input
            {...register("linkedin")}
            type="url"
            id="linkedin"
            placeholder="LinkedIn URL"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg "
          />
          {errors.linkedin && (
            <p className="mt-1 text-sm text-red-600">
              {errors.linkedin.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="resume"
            className="block text-sm font-medium text-left mb-1"
          >
            Resume/CV (PDF or Word, max 5MB)
          </label>
          <Controller
            name="resume"
            control={control}
            render={({ field: { ref, name, onBlur, onChange } }) => {
              return (
                <input
                  type="file"
                  ref={ref}
                  name={name}
                  id="resume"
                  accept=".pdf,.doc,.docx"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg  file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                  onBlur={onBlur}
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    onChange(file);
                  }}
                />
              );
            }}
          />

          {errors.resume && (
            <p className="mt-1 text-sm text-red-600">{errors.resume.message}</p>
          )}
        </div>

        <div>
          <label className="block text-2xl font-bold mb-4">
            Visa categories of interest?
          </label>
          <div className="grid grid-cols-1 gap-3">
            {VISA_OPTIONS.map((visa) => (
              <label key={visa} className="flex items-center">
                <input
                  {...register("interestedVisas")}
                  type="checkbox"
                  value={visa}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <span className="ml-2 text-sm">{visa}</span>
              </label>
            ))}
          </div>
          {errors.interestedVisas && (
            <p className="mt-1 text-sm text-red-600">
              {errors.interestedVisas.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="additionalInfo"
            className="block text-2xl font-bold mb-4"
          >
            How can we help you?
          </label>
          <textarea
            {...register("additionalInfo")}
            id="additionalInfo"
            rows={6}
            placeholder="What is your current status and when does it expire? What is your past immigration history? Are you looking for long-term permanent residency or short term employment visa or both? Are there any timeline considerations?"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg "
          />
          {errors.additionalInfo && (
            <p className="mt-1 text-sm text-red-600">
              {errors.additionalInfo.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3 px-4 bg-black text-white font-medium rounded-lg cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isSubmitting ? "Submitting..." : "Submit Application"}
        </button>
      </form>

      {showConfirmation && (
        <ConfirmationModal onClose={() => setShowConfirmation(false)} />
      )}
    </>
  );
}
