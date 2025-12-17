import { useEffect, useState } from "react";
import { Button, Image, Text } from "@mantine/core";
import { FileButton } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { IconTrash } from "@tabler/icons-react";
import placeholder from "../../../../../../assets/imagePlaceholder.png";
import { fileToDataUri } from "../../../../../../utils";
import { showErrorNotification } from "../../../../../../components/CustomToast";

function ImageUploadComponent({ onFileSelect, initialImage = "" }) {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");

  // Constants for validation
  const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB in bytes
  const ALLOWED_FILE_TYPES = ["image/jpeg", "image/jpg", "image/png"];
  const ALLOWED_EXTENSIONS = [".jpg", ".jpeg", ".png"];

  useEffect(() => {
    if (initialImage && initialImage !== "") {
      setPreviewUrl(initialImage);
    }
  }, [initialImage]);

  const handleDelete = () => {
    setFile(null);
    setPreviewUrl("");
    onFileSelect(null);
  };

  const validateFile = (file) => {
    // Check file size
    if (file.size > MAX_FILE_SIZE) {
      showErrorNotification("File size must be less than 5MB");

      return false;
    }

    // Check file type
    if (!ALLOWED_FILE_TYPES.includes(file.type)) {
      showErrorNotification(
        `Invalid file type. Allowed types are: ${ALLOWED_EXTENSIONS.join(", ")}`
      );

      return false;
    }

    // Additional check for file extension
    const fileName = file.name.toLowerCase();
    const hasValidExtension = ALLOWED_EXTENSIONS.some((ext) =>
      fileName.endsWith(ext)
    );

    if (!hasValidExtension) {
      showErrorNotification(
        `Invalid file extension. Allowed extensions are: ${ALLOWED_EXTENSIONS.join(
          ", "
        )}`
      );
      return false;
    }

    return true;
  };

  const handleFileChange = async (newFile) => {
    if (newFile) {
      // Validate file before processing
      if (!validateFile(newFile)) {
        return;
      }

      try {
        const uri = await fileToDataUri(newFile);
        setFile(newFile);
        setPreviewUrl(uri);
        onFileSelect(newFile);
      } catch (error) {
        console.error("Error converting file to URI:", error);
        notifications.show({
          title: "Error",
          message: "Failed to process image",
          color: "red",
        });
      }
    }
  };

  const getTruncatedFileName = (name) => {
    return name.length > 25 ? `${name.slice(0, 25)}...` : name;
  };

  const displayImage = previewUrl || initialImage;

  return (
    <div className="rounded-xl space-x-0 md:space-x-8 flex flex-col md:flex-row justify-between space-y-5 md:space-y-0">
      <div className="relative w-72 h-50 border-2 border-dashed border-[#d3d3d3] rounded-xl flex items-center justify-center bg-[#3a3a3a] group">
        {file || displayImage !== "" ? (
          <>
            <Image
              src={displayImage}
              alt="Quiz Image"
              className="w-full h-full object-cover rounded-lg"
              styles={{
                image: {
                  maxWidth: "100%",
                  maxHeight: "100%",
                  objectFit: "cover",
                },
              }}
            />
            <button
              onClick={handleDelete}
              className="absolute top-2 right-2 bg-red-600 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            >
              <IconTrash size={16} />
            </button>
          </>
        ) : (
          <Image
            src={placeholder}
            alt="Placeholder"
            className="w-24 h-24 invert"
          />
        )}
      </div>

      <div className="md:w-[50%] flex flex-col space-y-4">
        <Text className="text-sm text-gray-400">
          Upload your course image here. It must meet our course image quality
          standards to be accepted.
          <br />
          <strong>Important guidelines:</strong> 258×150 pixels; .jpg, .jpeg,
          .gif, or .png. No text on the image. Maximum file size: 5MB.
        </Text>

        <div className="flex items-center justify-between p-3 rounded-2xl border-[2px] border-cardBorder w-full max-w-md">
          <Text className="text-gray-400 text-sm italic">
            {file ? getTruncatedFileName(file.name) : "No file selected.."}
          </Text>

          <FileButton
            onChange={handleFileChange}
            accept={ALLOWED_FILE_TYPES.join(",")}
          >
            {(props) => (
              <Button
                {...props}
                className="!bg-[var(--primaryBlue)] hover:!bg-[var(--primaryBlue)] text-white px-5 py-2 rounded-full"
              >
                Upload
              </Button>
            )}
          </FileButton>
        </div>
      </div>
    </div>
  );
}

export default ImageUploadComponent;
