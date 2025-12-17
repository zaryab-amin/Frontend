import {
  Box,
  Button,
  Checkbox,
  Flex,
  Modal,
  NumberInput,
  RangeSlider,
  SimpleGrid,
  Text,
  TextInput,
} from "@mantine/core";
import styles from "./style.module.css";
import { IconSearch } from "@tabler/icons-react";
import { useForm } from "@mantine/form";
import { useEffect, useMemo } from "react";
import { CourseCategories } from "../../utils/constants";

const CourseFilterModal = ({ opened, onClose, queryFilter, setQueryFilter, courseType }) => {
  const difficulties = [
    { value: "beginner", label: "Beginner" },
    { value: "intermediate", label: "Intermediate" },
    { value: "advanced", label: "Advanced" },
  ];

  const allPricingOptions = [
    { value: "allCourses", label: "All Courses" },
    { value: "freeCourse", label: "Free Courses" },
    { value: "premiumCourse", label: "Premium Courses" },
  ];

  const pricingOptions = useMemo(() => {
    if (courseType === "premium") {
      return allPricingOptions.filter(
        (option) => !["freeCourse", "premiumCourse"].includes(option.value)
      );
    }
    return allPricingOptions;
  }, [courseType]);

  const form = useForm({
    initialValues: {
      search: "",
      category: [],
      difficultyLevel: [],
      minAmount: 0,
      maxAmount: 0,
      pricing: "allCourses",
    },
  });

  useEffect(() => {
    form.setValues({
      search: queryFilter.search || "",
      category: queryFilter.category || [],
      difficultyLevel: queryFilter.difficultyLevel || [],
      minAmount: queryFilter.minAmount || 0,
      maxAmount: queryFilter.maxAmount || 0,
      pricing: queryFilter.pricing || "allCourses",
    });
  }, [queryFilter]);

  const handleClose = () => {
    form.reset();
    onClose();
  };

  const handleSubmit = () => {
    setQueryFilter({
      search: form.values.search,
      category: form.values.category,
      difficultyLevel: form.values.difficultyLevel,
      minAmount: form.values.minAmount,
      maxAmount: form.values.maxAmount,
      pricing: form.values.pricing,
    });
    onClose();
  };

  const handleCheckboxChange = (field, value, checked) => {
    if (field === "courseType") {
      form.setFieldValue("courseType", checked ? [value] : ["allCourses"]);
      if (value === "purchasedCourses" && checked) {
        form.setFieldValue("minAmount", 0);
        form.setFieldValue("maxAmount", 0);
      }
    } else if (field === "pricing") {
      form.setFieldValue("pricing", value);
    } else {
      const current = form.values[field];
      const updated = checked ? [...current, value] : current.filter((item) => item !== value);
      form.setFieldValue(field, updated);
    }
  };

  const handleFieldChange = (field, value) => {
    form.setFieldValue(field, value);
  };

  return (
    <Modal
  withCloseButton
  size="xl"
  opened={opened}
  title="Filter"
  onClose={onClose}
  styles={{
    content: {
      backgroundColor: "#1A1A1B", // Pure dark content
      color: "#d1d5db",
    },
    header: {
      backgroundColor: "#1A1A1B", // Header bhi dark
      color: "#fff",
      borderBottom: "1px solid #4b4b4b",
    },
    title: {
      color: "#fff", // Title white
      fontWeight: 600,
    },
    body: {
      backgroundColor: "#1A1A1B", // Body bhi dark
      color: "#d1d5db",
    },
    close: {
      color: "#d1d5db", // Close button bhi light gray
      "&:hover": { backgroundColor: "#3a3a3a" },
    },
  }}
>

      <Box mt={25}>
        <Text size="16px" fw={600} c="white">
          Category
        </Text>
        <SimpleGrid mt={20} cols={{ base: 2, md: 3 }}>
          {CourseCategories.map((category) => (
            <Checkbox
              key={category}
              label={category}
              {...form.getInputProps("category")}
              value={category}
              checked={form.values.category.includes(category)}
              onChange={(event) => {
                const value = event.target.value;
                const isChecked = event.target.checked;
                handleCheckboxChange("category", value, isChecked);
              }}
              styles={{ label: { color: "#d1d5db" }, input: { backgroundColor: "#3a3a3a", borderColor: "#4b4b4b" } }}
            />
          ))}
        </SimpleGrid>
      </Box>
      <Box mt={25}>
        <Text size="16px" fw={600} c="white">
          Select difficulty
        </Text>
        <SimpleGrid mt={20} cols={{ base: 2, md: 3 }}>
          {difficulties.map((difficulty) => (
            <Checkbox
              key={difficulty.value}
              label={difficulty.label}
              value={difficulty.value}
              checked={form.values.difficultyLevel.includes(difficulty.value)}
              onChange={(event) => {
                const value = event.target.value;
                const isChecked = event.target.checked;
                handleCheckboxChange("difficultyLevel", value, isChecked);
              }}
              styles={{ label: { color: "#d1d5db" }, input: { backgroundColor: "#3a3a3a", borderColor: "#4b4b4b" } }}
            />
          ))}
        </SimpleGrid>
      </Box>
      <Box mt={25}>
        <Text size="16px" fw={600} c="white">
          Pricing
        </Text>
        <SimpleGrid mt={20} cols={{ base: 2, md: 3 }}>
          {pricingOptions.map((option) => (
            <Checkbox
              key={option.value}
              label={option.label}
              value={option.value}
              checked={form.values.pricing === option.value}
              onChange={(event) => {
                const value = event.target.value;
                const isChecked = event.target.checked;
                if (isChecked) {
                  handleCheckboxChange("pricing", value, isChecked);
                }
              }}
              styles={{ label: { color: "#d1d5db" }, input: { backgroundColor: "#3a3a3a", borderColor: "#4b4b4b" } }}
            />
          ))}
        </SimpleGrid>
      </Box>
      <Flex mt={35} w="100%" align="center" justify="center" gap={10}>
        <Button
          variant="deepWhite"
          onClick={handleClose}
          style={{ backgroundColor: "#3a3a3a", color: "white", borderRadius: 8 }}
          _hover={{ backgroundColor: "#444444" }}
        >
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
        >
          Save
        </Button>
      </Flex>
    </Modal>
  );
};

export default CourseFilterModal;