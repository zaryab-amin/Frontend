import { IconTrash } from "@tabler/icons-react";

const DeleteConfirmationModal = ({ isOpen, onClose, onConfirm, isLoading }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center p-4 z-50">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/20" onClick={onClose} />

      {/* Modal */}
      <div className="relative max-w-sm w-full">
        <div className="bg-[url('/assets/images/Delete.png')] bg-cover rounded-[29px] px-8 py-10">
          <div className="flex flex-col items-center text-center">
            {/* Triple-layered Delete Icon Circle */}
            <div className="w-16 h-16 rounded-full bg-red-200/30 flex items-center justify-center mb-6">
              <div className="w-12 h-12 rounded-full bg-red-200/50 flex items-center justify-center">
                <div className="w-10 h-10 rounded-full bg-red-100/80 flex items-center justify-center">
                  <IconTrash className="w-5 h-5 text-red-500" />
                </div>
              </div>
            </div>

            {/* Text Content */}
            <h2 className="text-[22px] font-semibold text-gray-800 mb-3">
              Delete Confirmation
            </h2>
            <div className="space-y-1 mb-8">
              <p className="text-gray-600 text-base">
                Do you really want to delete this event?
              </p>
              <p className="text-gray-500 text-base">
                This process cannot be undone
              </p>
            </div>

            {/* Buttons */}
            <div className="flex gap-3 w-full max-w-[280px]">
              <button
                onClick={onConfirm}
                disabled={isLoading}
                className="flex-1 px-6 py-2.5 bg-red-500 hover:bg-red-600 text-white rounded-full text-base font-medium transition-colors"
              >
                {isLoading ? (
                  <div className="flex items-center justify-center">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  </div>
                ) : (
                  "Delete"
                )}
              </button>

              <button
                onClick={onClose}
                disabled={isLoading}
                className="flex-1 px-6 py-2.5 bg-white hover:bg-gray-50 text-gray-600 rounded-full text-base font-medium transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmationModal;
