import { Box, Checkbox, Flex, Text, TextInput } from "@mantine/core";
import styles from "./style.module.css";
import { IconCircleCheckFilled } from "@tabler/icons-react";

const YesNoQuestion = ({ form }) => {
  return (
    <Box mt={40}>
      <Text className={styles.label}>
        Select Correct Option
      </Text>
      <Flex mt={12} gap={20} wrap={"wrap"} align={"center"}>
        {form?.values?.options?.map((option, idx) => (
          <TextInput
            w={"100%"}
            key={option?.optionId}
            maw={300}
            placeholder="Enter your question"
            classNames={{
              input: `${styles.questionInput} 
              ${form.values.correctOption.includes(option?.optionId) && styles?.selected}`
            }}
            leftSection={<Text>{form.values?.options?.[idx]?.value?.[0]}</Text>}
            rightSection={form.values.correctOption.includes(option?.optionId) ?
              <IconCircleCheckFilled color="#34BFA2" /> :
              <Checkbox
                value={option?.optionId}
                onChange={() => {
                  form.setFieldValue("correctOption", [option?.optionId])
                }}
              />
            }
            {...form.getInputProps(`options.${idx}.value`)}
          />
        ))}
      </Flex>
    </Box>
  )
}

export default YesNoQuestion;