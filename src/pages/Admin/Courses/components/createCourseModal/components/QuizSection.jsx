import { useState } from "react";
import {
  Tabs,
  Box,
  Group,
  Button,
  TextInput,
  Stack,
  Text,
  Radio,
} from "@mantine/core";
import {
  IconPlus,
  IconCheck,
  IconX,
  IconCircle,
  IconCheckbox,
  IconEdit,
} from "@tabler/icons-react";
import QuizTable from "./QuizTable";

const OptionItem = ({ index, label, checked, onChange }) => (
  <Box
    onClick={() => onChange(index)}
    className={`flex justify-between items-center p-2 px-4 rounded-2xl border-2 cursor-pointer transition-all w-[50%] ${checked
        ? "border-green-500 bg-gray-100"
        : "border-gray-300 bg-white hover:border-green-400"
      }`}
    style={{ minWidth: "150px" }}
  >
    <Text className={`text-md ${checked ? "font-semibold" : "font-normal"}`}>
      {label}
    </Text>
    {checked && <IconCheck size={20} className="text-green-500" />}
  </Box>
);

const QuizTabs = () => {
  const [activeTab, setActiveTab] = useState("addQuestion");
  const [answerType, setAnswerType] = useState(null);
  const [question, setQuestion] = useState("");
  const [multipleChoiceAnswers, setMultipleChoiceAnswers] = useState(["", ""]);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [quizSaved, setQuizSaved] = useState(false);

  const resetForm = () => {
    setQuestion("");
    setMultipleChoiceAnswers(["", ""]);
    setSelectedAnswer(null);
  };

  const handleAnswerTypeChange = (type) => {
    setAnswerType(type);
    resetForm(); // Reset the form whenever answer type changes
  };

  const handleAddAnswer = () => {
    if (multipleChoiceAnswers.length < 4) {
      setMultipleChoiceAnswers((prev) => [...prev, ""]);
    }
  };

  const handleAnswerChange = (index, value) => {
    const newAnswers = [...multipleChoiceAnswers];
    newAnswers[index] = value;
    setMultipleChoiceAnswers(newAnswers);
  };

  const handleRemoveAnswer = (index) => {
    if (multipleChoiceAnswers.length > 2) {
      setMultipleChoiceAnswers((prev) => prev.filter((_, i) => i !== index));
    }
  };

  const addQuestion = () => {
    const newQuestion = {
      question,
      answerType,
      options: [...multipleChoiceAnswers],
      selectedAnswer,
    };
    setCurrentQuestion(newQuestion);
    console.log("Added/Updated Question:", newQuestion);
    setQuizSaved(true);
  };

  const renderYesNoOptions = () => (
    <Group position="center" mt="md">
      {["Yes", "No"].map((option, index) => (
        <OptionItem
          key={index}
          index={index}
          label={option}
          checked={selectedAnswer === index}
          onChange={(val) => setSelectedAnswer(val)}
        />
      ))}
    </Group>
  );

  const renderMultipleChoiceOptions = () => (
    <Stack spacing="sm" mt="md">
      {multipleChoiceAnswers.map((answer, index) => (
        <Group key={index} align="center" spacing="sm">
          <Radio
            className="cursor-pointer"
            value={index}
            checked={selectedAnswer === index}
            onChange={() => setSelectedAnswer(index)}
          />
          <Text>{String.fromCharCode(65 + index)}</Text>
          <TextInput
            value={answer}
            onChange={(e) => handleAnswerChange(index, e.target.value)}
            placeholder="Enter answer"
            className="flex-1"
          />
          {multipleChoiceAnswers.length > 2 && (
            <IconX
              size={16}
              color="red"
              className="cursor-pointer"
              onClick={() => handleRemoveAnswer(index)}
            />
          )}
        </Group>
      ))}
      {multipleChoiceAnswers.length < 4 && (
        <Button
          leftSection={<IconPlus size={16} />}
          variant="outline"
          onClick={handleAddAnswer}
        >
          Add Answer
        </Button>
      )}
    </Stack>
  );

  const renderSavedQuizComponent = () => (
    <Box className="flex items-center p-4 rounded-xl bg-gray-100 shadow-sm">
      <Box className="w-16 h-16 rounded-lg bg-green-300 flex-shrink-0"></Box>
      <Box className="ml-4 flex-grow">
        <Text weight={600} size="lg">
          {currentQuestion.question}
        </Text>
        <Button
          leftSection={<IconEdit size={16} />}
          variant="outline"
          className="mt-2"
          onClick={() => setQuizSaved(false)}
        >
          Edit Content
        </Button>
      </Box>
    </Box>
  );

  return quizSaved ? (
    renderSavedQuizComponent()
  ) : (
    <Tabs
      value={activeTab}
      onChange={setActiveTab}
      keepMounted={true}
      styles={{
        tabsList: {
          borderBottom: "2px solid #427A8A",
          justifyContent: "flex-start",
        },
        tab: {
          position: "relative",
          padding: "8px 16px",
          fontSize: "1rem",
          color: "#427A8A",
          "&[data-active]": {
            color: "#427A8A",
            fontWeight: "bold",
          },
        },
        indicator: {
          height: "2px",
          backgroundColor: "#427A8A",
          transition: "width 0.3s ease, transform 0.3s ease",
        },
      }}
    >
      <Tabs.List className="space-x-2">
        <Tabs.Tab value="addQuestion">
          <Box
            className={`flex items-center space-x-2 transition-all duration-300 ease-in-out ${activeTab === "addQuestion"
                ? "border-2 border-primary bg-primaryBg py-2 px-4 rounded-xl"
                : "border-0 py-2 px-4"
              }`}
          >
            <Text className="text-lg text-primary">Add Question</Text>
          </Box>
        </Tabs.Tab>
        <Tabs.Tab value="existingQuiz">
          <Box
            className={`flex items-center space-x-2 transition-all duration-300 ease-in-out ${activeTab === "existingQuiz"
                ? "border-2 border-primary bg-primaryBg py-2 px-4 rounded-xl"
                : "border-0 py-2 px-4"
              }`}
          >
            <Text className="text-lg text-primary">Existing Quiz</Text>
          </Box>
        </Tabs.Tab>
      </Tabs.List>

      <Tabs.Panel value="addQuestion" pt="sm">
        <Group position="center" spacing="xl" className="mb-4">
          <Button
            leftSection={<IconCircle size={16} />}
            onClick={() => handleAnswerTypeChange("yesNo")}
            className={`transition-all ${answerType === "yesNo"
                ? "!bg-[var(--primaryBlue)] text-white"
                : "bg-white text-primary border border-primary"
              }`}
          >
            Yes / No
          </Button>
          <Button
            leftSection={<IconCheckbox size={16} />}
            onClick={() => handleAnswerTypeChange("multipleChoice")}
            className={`transition-all ${answerType === "multipleChoice"
                ? "!bg-[var(--primaryBlue)] text-white"
                : "bg-white text-primary border border-primary"
              }`}
          >
            Multiple Choice
          </Button>
        </Group>

        {answerType && (
          <TextInput
            placeholder="Enter your question"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            className="mb-4"
          />
        )}

        {answerType === "yesNo" && renderYesNoOptions()}
        {answerType === "multipleChoice" && renderMultipleChoiceOptions()}

        <Button onClick={addQuestion} className="mt-4">
          Save
        </Button>
      </Tabs.Panel>
      <Tabs.Panel value="existingQuiz" pt="sm">
        <QuizTable />
      </Tabs.Panel>
    </Tabs>
  );
};

export default QuizTabs;
