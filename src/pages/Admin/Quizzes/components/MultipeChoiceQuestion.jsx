import { ActionIcon, Box, Checkbox, Flex, Text, TextInput } from "@mantine/core";
import styles from "./style.module.css";
import { IconCircleCheckFilled, IconPlus, IconX } from "@tabler/icons-react";
import { useState } from "react";
import { generateRandomCharacters } from "../../../../utils";
import { capitalLetters } from "../../../../utils/constants";

const MultipleChoiceQuestion = ({ form }) => {

  const [newOption, setNewOption] = useState("")

  const handleRemoveOption = (optionIdx) => {
    form.removeListItem("options", optionIdx);
  }

  const handleAddOption = () => {
    form.insertListItem("options", { optionId: `option-${generateRandomCharacters(6)}`, value: newOption });
    setNewOption("")
  }

  return (
    <Box mt={40}>
      <Text className={styles.label}>
        Type and Select Answer
      </Text>
      {form?.values?.options?.map((option, idx) => (
        <Flex mt={12} align={"center"} key={option}>
          <TextInput
            w={"100%"}
            placeholder="Enter your question"
            classNames={{
              input: styles.questionInput
            }}
            leftSection={<Text>{capitalLetters[idx]}</Text>}
            rightSection={form.values.correctOption?.includes(option?.optionId) ?
              <IconCircleCheckFilled
                onClick={() => {
                  form.setFieldValue(
                    "correctOption",
                    form.values.correctOption?.filter((correctOption) => correctOption !== option?.optionId)
                  )
                }}
                color="#34BFA2"
              /> :
              <Checkbox
                value={option?.optionId}
                onChange={() => {
                  form.setFieldValue(
                    "correctOption",
                    form.values.correctOption?.includes(option?.optionId) ?
                      form.values.correctOption?.filter((correctOption) => correctOption !== option?.optionId) :
                      [...form.values.correctOption, option?.optionId]
                  )
                }}
              />
            }
            {...form.getInputProps(`options.${idx}.value`)}
          />
          <ActionIcon onClick={() => handleRemoveOption(idx)} variant="transparent">
            <IconX color="#F93055B2" />
          </ActionIcon>
        </Flex>
      ))}
      <TextInput
        w={"calc(100% - 30px)"}
        placeholder="Type here"
        classNames={{
          input: styles.transparentInput
        }}
        value={newOption}
        onChange={(e) => setNewOption(e.target.value)}
        mt={12}
        leftSection={
          <ActionIcon onClick={handleAddOption} variant="transparent">
            <IconPlus color="var(--textBlack)" />
          </ActionIcon>
        }
      />
    </Box>
  )
}

export default MultipleChoiceQuestion;
