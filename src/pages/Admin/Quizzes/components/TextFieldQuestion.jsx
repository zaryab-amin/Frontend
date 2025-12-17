import { ActionIcon, Box, Flex, Text, TextInput } from "@mantine/core";
import styles from "./style.module.css";
import { IconPlus, IconX } from "@tabler/icons-react";
import { useState } from "react";
import { generateRandomCharacters } from "../../../../utils";
import { capitalLetters } from "../../../../utils/constants";

const TextFieldQuestion = ({ form }) => {

  const [newOption, setNewOption] = useState("")

  const handleRemoveOption = (optionIdx) => {
    form.removeListItem("descriptiveAnswers", optionIdx);
  }

  const handleAddOption = () => {
    form.insertListItem("descriptiveAnswers", { answerId: `answer-${generateRandomCharacters(6)}`, value: newOption });
    setNewOption("")
  }
  return (
    <Box mt={40}>
      <Text className={styles.label}>
        Add Different Answers
      </Text>
      {form?.values?.descriptiveAnswers?.map((answer, idx) => (
        <Flex mt={12} align={"center"} key={answer?.answerId}>
          <TextInput
            w={"100%"}
            placeholder="Enter your question"
            classNames={{
              input: `${styles.questionInput}`
            }}
            leftSection={<Text>{capitalLetters[idx]}</Text>}
            {...form.getInputProps(`descriptiveAnswers.${idx}.value`)}
          />
          <ActionIcon variant="transparent" onClick={() => handleRemoveOption(idx)}>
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
        mt={12}
        leftSection={
          <ActionIcon variant="transparent" onClick={handleAddOption}>
            <IconPlus color="var(--textBlack)" />
          </ActionIcon>
        }
      />
    </Box>
  )
}

export default TextFieldQuestion;