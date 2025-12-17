import { Box, Button, Group, Image, NumberInput } from "@mantine/core";
import { IconWallet } from "@tabler/icons-react";
import { useEffect, useState } from "react";
import IconThumbsUp from "../../../../../../assets/assets/IconThumbsUp.svg";
import IconThumbsUpWhite from "../../../../../../assets/assets/IconThumbsUpWhite.svg";
import IconDiamond from "../../../../../../assets/assets/IconDiamond.svg";
import IconDiamondPurple from "../../../../../../assets/assets/IconDiamondPurple.svg";

export default function CourseTypeToggle({ form }) {
  const courseTypes = ["free", "premium"];
  const [selectedType, setSelectedType] = useState(
    form.values.courseType || "free"
  );

  useEffect(() => {
    setSelectedType(form.values.courseType || "free");
  }, [form.values.courseType]);

  return (
    <div className="flex justify-between items-start">
      <div>
        <div className="text-gray-300 font-medium text-xs mb-2">
          Course Type
        </div>
        <Group spacing="md" align="center">
          {courseTypes.map((type) => (
            <Button
              key={type}
              leftSection={
                <Image
                  src={
                    type === "free"
                      ? selectedType === "free"
                        ? IconThumbsUpWhite
                        : IconThumbsUp
                      : selectedType === "premium"
                      ? IconDiamond
                      : IconDiamondPurple
                  }
                />
              }
              // variant="default"
              className={`transition-colors duration-200 ${
                selectedType === type
                  ? "bg-[#427A8A] !text-white"
                  : "bg-[#3a3a3a] text-gray-200"
              }`}
              onClick={() => {
                setSelectedType(type);
                form.setFieldValue("courseType", type);

                if (type === "free") form.setFieldValue("price", 0);
              }}
              radius="md"
              size="md"
            >
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </Button>
          ))}
        </Group>
      </div>

      {selectedType === "premium" && (
        <Box>
          <NumberInput
            label="Course Price"
            placeholder="Enter price"
            size="xs"
            leftSection={<IconWallet className="text-[#427A8A]" />}
            value={form.values.coursePrice}
            onChange={(value) => form.setFieldValue("coursePrice", value)}
            error={form.errors.coursePrice}
            min={1}
            step={1}
            required
            styles={{
              input: {
                backgroundColor: "#1A1A1B",
                border: "1px solid #4b4b4b",
                color: "white",
                padding: "12px 34px",
                height: "40px",
              },
              label: {
                color: "#cfcfcf",
                fontWeight: 500,
                fontSize: "13px",
              },
            }}
          />
        </Box>
      )}
    </div>
  );
}
