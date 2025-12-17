import { useEffect, useState } from "react";
import { api } from "../../../../../../config/api";
import { API_URL } from "../../../../../../config";

function PDFViewerWithProgress  ({ url, lectureId, purchaseId }) {
  const [added, setAdded] = useState(false);
  const [marked, setMarked] = useState(false);

  useEffect(() => {
    if (!purchaseId || !lectureId) return;

    const initializeAndMark = async () => {
      try {
        if (!added) {
          await api.post(
            `${API_URL}/purchase/addCourseModuleAndLectures/${purchaseId}`,
            { lectureId }
          );
          console.log("PDF lecture added to purchase");
          setAdded(true);
        }

        if (!marked) {
          await api.post(
            `${API_URL}/purchase/updateLectureProgress/${purchaseId}`,
            { lectureId, progress: 100 }
          );
          console.log("PDF marked as 100%");
          setMarked(true);
        }
      } catch (err) {
        console.error("PDF progress error:", err);
      }
    };

    initializeAndMark();
  }, [url, lectureId, purchaseId, added, marked]);

  return (
    <iframe
      src={`${url}?#toolbar=0&navpanes=0&scrollbar=0`}
      title="PDF Lecture"
      style={{ width: "100%", height: "550px", border: "none" }}
    />
  );
};

export default PDFViewerWithProgress