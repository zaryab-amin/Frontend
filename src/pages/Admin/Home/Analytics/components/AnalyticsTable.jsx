import { useState } from "react";
import { Group, Button, Text, Box } from "@mantine/core";
import CustomSegmentedControl from "../../../../../components/CustomSegmentedControl";
import { useNavigate } from "react-router-dom";
import CourseTable from "./CourseTable";
import QuizTable from "./QuizTable";
import UserTable from "./UserTable";
import SearchInput from "../../../../../components/CustomSearchField";

const AnalyticsTables = ({ onSegmentChange, showSegmentControl = true }) => {
  const [selectedCategory, setSelectedCategory] = useState("courses"); // Set default category to 'courses'

  const navigate = useNavigate();

  // Handle segment change
  const handleSegmentChange = (value) => {
    setSelectedCategory(value); // Update state when a segment is selected
    if (onSegmentChange) {
      onSegmentChange(value);
    }
  };

  // Navigate to Courses page
  const navigateToCourses = () => {
    switch (selectedCategory) {
      case "users":
        navigate("/admin-users");
        break;
    }
  };

  // Render content based on the selected category
  const renderContent = () => {
    switch (selectedCategory) {
      case "courses":
        return <CourseTable showSearch={false} />;
      case "quizzes":
        return <QuizTable showSearch={false} />;
      case "users":
        return <UserTable showSearch={false} />;
      default:
        return <CourseTable showSearch={false} />;
    }
  };

  return (
    <div className="rounded-2xl">
      <Group position="apart" mb="md" className="flex justify-between">
        <Box className="flex flex-col lg:flex-row lg:space-x-10 lg:justify-center lg:items-center">
          <Text className="font-semibold text-lg text-primaryText">
            {selectedCategory === "courses"
              ? "Courses"
              : selectedCategory === "quizzes"
              ? "Quizzes"
              : "Users"}
          </Text>
          {showSegmentControl && (
            <div className="mt-3">
              <CustomSegmentedControl
                options={[
                  { label: "All Courses", value: "courses" },
                  { label: "All Quizzes", value: "quizzes" },
                  { label: "All Users", value: "users" },
                ]}
                value={selectedCategory} // Ensure selected category is reflected
                onChange={handleSegmentChange} // Handle change
              />
            </div>
          )}
        </Box>
        <Box className="flex flex-col lg:flex-row lg:space-x-2 space-y-3 lg:space-y-0 justify-center lg:items-center">
          <SearchInput placeholder="Search..." />
          <Button
            variant="outline"
            size="sm"
            radius="md"
            color="gray"
            className="!text-white !bg-[#121416] hover:!bg-[#2a2a2a] border border-[#3a3a3a] rounded-xl px-4 h-12 transition-colors"
            styles={{
              root: {
                borderColor: "#4b4b4b",
              },
            }}
            onClick={navigateToCourses}
          >
            See All
          </Button>
        </Box>
      </Group>

      {/* Render content based on selected category */}
      {renderContent()}
    </div>
  );
};

export default AnalyticsTables;
