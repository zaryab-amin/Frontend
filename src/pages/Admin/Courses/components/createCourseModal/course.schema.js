import { z } from "zod";
import { createSafeStringValidator } from "../../../../../utils/validators";

export const basicCourseSchema = () => {
  return z.object({
    courseName: createSafeStringValidator()
      .min(2, { message: "Course name must be at least 2 characters" })
      .max(100, { message: "Course name must be at most 100 characters" }),
    courseCategory: createSafeStringValidator().min(2, {
      message: "Course category is required",
    }),
    difficultyLevel: createSafeStringValidator().min(2, {
      message: "Skill level is required",
    }),
    description: z
      .string()
      .min(2, { message: "Course description is required" }),
  });
};

export const additionalCourseSchema = ({ courseType }) => {
  return z.object({
    courseType: createSafeStringValidator().min(2, {
      message: "Course type is required",
    }),
    courseSkills: z.string().min(2, { message: "Course skills are required" }),
    courseRequirements: z
      .string()
      .min(2, { message: "Course requirements are required" }),
    certificateDescription: z
      .string()
      .min(1, { message: "Certificate description is required" }),
    coursePrice: z
      .number()
      .default(0)
      .refine(
        (val) => {
          if (courseType === "premium" && val <= 0) {
            return false;
          }
          return true;
        },
        { message: "Course price must be greater than 0" }
      ),
  });
};

export const quizQuestionSchema = z.object({
  question_number: z.number().min(1, "Question number is required"), // Ensures a non-negative number
  question: z.string().min(2, "Question is required"),
  questionType: z.string().min(2, "Question type is required"),
  options: z
    .array(
      z.object({
        optionId: z.string().optional(),
        value: z.string(),
      })
    )
    .optional(),
  correctOption: z.array(z.string()).optional(),
  descriptiveAnswers: z
    .array(
      z.object({
        answerId: z.string().optional(),
        value: z.string(),
      })
    )
    .optional(),
});

export const quizSchema = z.object({
  name: z.string().min(2, { message: "Quiz name is required" }),
  questions: z
    .array(quizQuestionSchema)
    .min(1, { message: "Each question must have at least 1 question" }),
});

// Define Lecture schema
export const lectureSchema = z.object({
  lectureId: z.string(),
  title: z.string().min(2, { message: "Lecture title is required" }),
  duration: z.number().positive({ message: "Duration must be greater than 0" }), // For example, in minutes
  lectureType: z.string().min(2, { message: "lectureType is required" }),
  lectureContent: z.string().min(2, { message: "lectureContent is required" }),
  videoSrc: z.object({
    fileName: z.string().trim().min(2, "File name is required"), // Represents the fileName field as a trimmed, non-empty string
    url: z.string().trim().url("Invalid URL"), // Represents the URL field as a valid URL string
    status: z.string(), // Enum type for the status field with default value
  }),
  quiz: quizSchema,
});

// Define Module schema with multiple lectures
export const moduleSchema = z.object({
  moduleId: z.string(),
  moduleTitle: z.string().min(2, { message: "Module name is required" }),
  creditHours: z
    .number()
    .positive({ message: "Credit hours must be greater than 0" }),
  lectures: z
    .array(lectureSchema)
    .min(1, { message: "Each module must have at least one lecture" }),
});

export const courseCreationSchema = () => {
  return z.object({
    modules: z
      .array(moduleSchema)
      .min(1, { message: "Course must have at least one module" }),
  });
};
