import { Button } from "@mantine/core";
import { useEffect } from "react";

const PublishModal = ({
  isPublished,
  isOpen,
  onClose,
  onSaveTemplate,
  onPublish,
  onUnpublish,
  loading,
  user,
  setShowStripeModal,
}) => {
  const prescientOrganizationId = import.meta.env.VITE_PRECIENT_ORGANIZATION_ID;
  // Handle ESC key press
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      // Prevent scrolling when modal is open
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Handle click outside
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  // Handle button actions
  const handleSaveTemplate = () => {
    onSaveTemplate?.();
    onClose();
  };

  const handlePublish = () => {
    onPublish?.(); // direct publish call
    onClose?.();   // modal close after publish
  };


   const handleUnpublish = () => {
    onUnpublish?.();
    onClose?.();
  };

  return (
    <div
      className="fixed inset-0 bg-[#101012]/80 flex items-center justify-center p-4 z-50 animate-fadeIn"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="rounded-3xl shadow-lg max-w-md w-full p-8 animate-slideUp bg-[#1E1E22] border border-[#3a3a3a]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col items-center text-center">
          {/* Green checkmark circle */}
          <div className="w-16 h-16 rounded-full bg-[#1a2e1a] flex items-center justify-center mb-4">
            <div className="w-12 h-12 rounded-full bg-[#234523] flex items-center justify-center">
              <svg
                className="w-6 h-6 text-[#52B749]"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
          </div>

          {/* Text content */}
          <h2
            id="modal-title"
            className="text-xl font-semibold text-[#E4E4E4] mb-2"
          >
            {isPublished ? "Unpublish Quiz" : "Publish Quiz"}
          </h2>
          <p className="text-[#C4C4C4] mb-6 text-sm leading-relaxed">
            You can either publish the quiz immediately or save it to publish later.
            It will appear in your template quizzes.
          </p>

          {/* Buttons */}
          <div className="flex gap-4 w-full">
            <Button
              variant="subtle"
              className="flex-1 px-4 py-2 border border-[#427A8A] text-[#E4E4E4] rounded-lg bg-transparent hover:bg-[#2A2A2E] transition-colors"
              onClick={handleSaveTemplate}
              aria-label="Save as template"
            >
              Save as template
            </Button>
            <Button
              className="flex-1 px-4 py-2 !bg-[#427A8A] text-white rounded-lg hover:bg-[#3A6E7C] transition-colors"
              onClick={isPublished ? handleUnpublish : handlePublish}
              aria-label="Save and publish quiz"
              loading={loading}
            >
              {isPublished ? "Unpublish" : "Save & Publish"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PublishModal;
