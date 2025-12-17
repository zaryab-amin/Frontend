import CourseIconA from "../assets/CourseIcons/CourseIconA.png";
import CourseIconB from "../assets/CourseIcons/CourseIconB.png";
import CourseIconC from "../assets/CourseIcons/CourseIconC.png";
import CourseIconD from "../assets/CourseIcons/CourseIconD.png";

export const COOKIE_EXPIRATION_TIME = 86400; // 1 day
export const TOKEN_COOKIE = "access_token";

export const getCourseTypeImage = (type) => {
  const courseTypeImage = {
    free: CourseIconA,
    freemium: CourseIconB,
    premium: CourseIconC,
  };
  return courseTypeImage[type] || CourseIconD;
};

export const CourseCategories = [
  "Design",
  "Art",
  "Development",
  "ISO",
  "Management",
  "Leadership",
  "Security",
  "Auditor",
  "Business",
  "Marketing",
  "Data Science",
  "Programming",
  "Finance",
  "Health & Wellness",
  "Language Learning",
  "Project Management",
  "Soft Skills",
  "Entrepreneurship",
  "Cybersecurity",
  "Cloud Computing",
  "AI & Machine Learning",
  "Ethics & Compliance",
  "DevOps",
  "Sales",
  "Customer Service",
  "Photography & Videography",
  "Writing & Publishing",
  "Mathematics & Statistics",
  "Education & Training",
  "Engineering",
  "Human Resources (HR)",
  "Legal & Regulatory Compliance",
  "Gaming & Game Design",
];

export const capitalLetters = Array.from({ length: 26 }, (_, i) =>
  String.fromCharCode(65 + i)
);
