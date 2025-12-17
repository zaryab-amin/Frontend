import React, { useMemo, useEffect, useRef, useState } from "react";
import DOMPurify from "dompurify";
import { Card } from "@mantine/core";
import { useMutation } from "@tanstack/react-query";
import { api } from "../../config/api";
import { API_URL } from "../../config";

const SafeRichTextDisplay = ({ lecture, purchaseId, setCourse }) => {
  const { lectureContent } = lecture;
  const scrollRef = useRef(null);
  const [hasScrolledToBottom, setHasScrolledToBottom] = useState(false);

  const sanitizedContent = useMemo(
    () => DOMPurify.sanitize(lectureContent),
    [lectureContent]
  );

  const { mutate: updateLectureProgress } = useMutation(
    async (body) => {
      const response = await api.post(
        `${API_URL}/purchase/updateLectureProgress/${purchaseId}`,
        body
      );
      return response.data;
    },
    {
      onSuccess: (res) => {
        console.log("Lecture progress updated successfully:", res);
      },
      onError: (error) => {
        console.error("Error updating lecture progress:", error);
      },
    }
  );

  const updateCourseState = (progress, completedAt) => {
    setCourse((prevCourse) => {
      const updatedModules = prevCourse.modules.map((module) => ({
        ...module,
        lectures: module.lectures.map((lec) =>
          lec._id === lecture._id ? { ...lec, progress, completedAt } : lec
        ),
      }));
      return { ...prevCourse, modules: updatedModules };
    });
  };

  useEffect(() => {
    const element = scrollRef.current;
    if (element) {
      const contentFits =
        element.scrollHeight <= element.clientHeight && !hasScrolledToBottom;

      if (contentFits) {
        setHasScrolledToBottom(true);
        const completedAt = new Date().toISOString();
        updateLectureProgress({
          lectureId: lecture._id,
          progress: 100,
          completedAt,
        });
        updateCourseState(100, completedAt);
        console.log("Lecture progress updated in state");
      }
    }
  }, [
    sanitizedContent,
    hasScrolledToBottom,
    updateLectureProgress,
    setCourse,
    lecture,
  ]);

  useEffect(() => {
    const handleScroll = () => {
      const element = scrollRef.current;
      if (
        element &&
        element.scrollTop + element.clientHeight >= element.scrollHeight &&
        !hasScrolledToBottom
      ) {
        setHasScrolledToBottom(true);
        const completedAt = new Date().toISOString();
        updateLectureProgress({
          lectureId: lecture._id,
          progress: 100,
          completedAt,
        });
        updateCourseState(100, completedAt);
        console.log("done");
      }
    };

    const element = scrollRef.current;
    if (element) {
      element.addEventListener("scroll", handleScroll);
    }

    return () => {
      if (element) {
        element.removeEventListener("scroll", handleScroll);
      }
    };
  }, [hasScrolledToBottom, updateLectureProgress]);

  useEffect(() => {
    setHasScrolledToBottom(false); // Reset when a new lecture is selected
  }, [lecture]);

  return (
    <Card
      className="w-full max-w-6xl h-[50vh] overflow-y-auto bg-[var(--bgGrey)] border border-[#4b4b4b] text-white"
      ref={scrollRef}
    >
      <div className="p-4">
        <div
          className="prose prose-slate max-w-none"
          dangerouslySetInnerHTML={{ __html: sanitizedContent }}
        />
      </div>
    </Card>
  );
};

export default SafeRichTextDisplay;
