import {
  Box,
  Text,
  Flex,
  TextInput,
  Select,
  Group,
  Button,
  Image,
} from "@mantine/core";
import {
  IconCheck,
} from "@tabler/icons-react";
import styles from "./style.module.css";
import MultipleChoiceQuestion from "./MultipeChoiceQuestion";
import YesNoQuestion from "./YesNoQuestion";
import TextFieldQuestion from "./TextFieldQuestion";
import { useForm, zodResolver } from "@mantine/form";
import { useEffect } from "react";
import { quizQuestionSchema } from "../../Courses/components/createCourseModal/course.schema";
import { generateRandomCharacters } from "../../../../utils";
import IconMCQs from "../../../../assets/assets/IconMCQs.svg";
import IconYesNo from "../../../../assets/assets/IconYesNo.svg";
import IconDescriptiveQuestion from "../../../../assets/assets/IconDescriptiveQuestion.svg";

const iconProps = {
  stroke: 1.5,
  color: "currentColor",
  opacity: 0.6,
  size: 18,
};

const icons = {
  "yes/no": <Image src={IconYesNo} {...iconProps} />,
  descriptiveQuestion: (
    <Image src={IconDescriptiveQuestion} {...iconProps} />
  ),
  mcqs: <Image src={IconMCQs} {...iconProps} />,
};

const renderSelectOption = ({ option, checked }) => (
  <Group flex="1" gap="xs">
    {icons[option.value]}
    {option.label}
    {checked && (
      <IconCheck style={{ marginInlineStart: "auto" }} {...iconProps} />
    )}
  </Group>
);

const AddQuestion = ({ question, onCancel, onSave }) => {
  const form = useForm({
    initialValues: {
      question_number: 0,
      question: "",
      questionType: "",
      options: [],
      correctOption: [],
      descriptiveAnswers: [],
    },
    validate: zodResolver(quizQuestionSchema),
  });

  useEffect(() => {
    if (question && Object.keys(question).length) {
      form.setValues({
        question_number: question?.question_number,
        question: question?.question,
        questionType: question?.questionType,
        options: question?.options || [],
        correctOption: question?.correctOption || [],
        descriptiveAnswers: question?.descriptiveAnswers || [],
      });
    }
  }, [question]);

  const handleCancel = () => {
    form.reset();
    onCancel();
  };

  const handleSave = () => {
    if (!form.isValid()) {
      return form.validate();
    }
    onSave(form.values, question?._id);
  };

  return (
    <Box mt={20}>
      <Flex align={"center"} gap={10}>
        <Text className={styles.label}>Question</Text>
        <Select
          allowDeselect={false}
          data={[
            { value: "yes/no", label: "Yes/No" },
            { value: "mcqs", label: "MCQs" },
            // { value: "descriptiveQuestion", label: "Descriptive" },
          ]}
          {...form.getInputProps("questionType")}
          onChange={(type) => {
            const defaultOptions = [
              {
                optionId: `option-${generateRandomCharacters(6)}`,
                value: "Yes",
              },
              {
                optionId: `option-${generateRandomCharacters(6)}`,
                value: "No",
              },
            ];
            form.setFieldValue("questionType", type);
            form.setFieldValue(
              "options",
              type === "yes/no" ? defaultOptions : []
            );
          }}
          renderOption={renderSelectOption}
          leftSection={icons[form?.values?.questionType]}
        />
      </Flex>
      <Box mt={20}>
        <TextInput
          w={"100%"}
          placeholder="Enter your question"
          classNames={{
            input: styles.questionInput,
          }}
          {...form.getInputProps("question")}
        />
        {form.values.questionType === "yes/no" && <YesNoQuestion form={form} />}
        {form.values.questionType === "mcqs" && (
          <MultipleChoiceQuestion form={form} />
        )}
        {form.values.questionType === "descriptiveQuestion" && (
          <TextFieldQuestion form={form} />
        )}
      </Box>
      <div className="space-x-2 flex justify-end w-full mt-4">
        <Button
          variant="outline"
          size="sm"
          className="p-[12px] h-[40px] rounded-[12px] text-[14px]"
          onClick={handleCancel}
        >
          Cancel
        </Button>
        <Button
          size="sm"
          onClick={handleSave}
          className="!bg-[var(--primaryBlue)] text-white p-[12px] h-[40px] rounded-[12px] text-[14px]"
        >
          Save
        </Button>
      </div>
    </Box>
  );
};

export default AddQuestion;
