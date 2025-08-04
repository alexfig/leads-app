"use client";

interface ConfirmationModalProps {
  onClose: () => void;
}

export default function ConfirmationModal({ onClose }: ConfirmationModalProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg p-8 max-w-2xl w-full py-12">
        <div className="text-center">
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100 mb-4">
            <svg
              className="h-6 w-6 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h2 className="text-2xl font-bold">Thank You!</h2>
          <p className="mt-3 text-lg font-bold max-w-xl">
            Your information was submitted to our team of immigration attorneys.
            Expect an email from hello@tryalma.ai.
          </p>
          <button
            onClick={onClose}
            className="w-full px-4 py-2 mt-12 max-w-sm bg-black text-white rounded-lg cursor-pointer"
          >
            Go Back to Homepage
          </button>
        </div>
      </div>
    </div>
  );
}
