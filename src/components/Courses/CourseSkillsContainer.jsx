import { Flex, Grid, Paper, Text } from "@mantine/core"
import { IconCheck } from "@tabler/icons-react";


const CourseSkillsContainer = ({ skills }) => {

  const learningSkills = [
    "Critical Thinking",
    "User Interface Design",
    "User Experience Research",
    "Some Relevant Design History",
    "History of Digital Product Design",
    "Design Processes",
    "How Human Perception Works",
    "Increased Creativity",
    "Usability Testing",
    "Applied Psychology in Design",
  ]

  return (
    <Paper w={"100%"} px={50} py={30} style={{backgroundColor: "#1A1A1B", border: "1px solid #4b4b4b"}}>
      <Text size="18px" c={"white"} fw={600}>What you&#39;ll learn</Text>
      <Grid gutter={10} mt={25} justify="space-between">
        {skills?.length > 0 ? skills.map((skill) => (
          <Grid.Col key={skill} span={{ sm: 12, md: 6 }}>
            <Flex gap={10} align={"center"}>
              <IconCheck size={18} className="text-gray-300" />
              <Text lh={"20px"} size="14px" className="text-gray-300">{skill}</Text>
            </Flex>
          </Grid.Col>
        )) : learningSkills.map((skill) => (
          <Grid.Col key={skill} span={{ sm: 12, md: 6 }}>
            <Flex gap={10} align={"center"}>
              <IconCheck size={18} className="text-gray-300" />
              <Text lh={"20px"} size="14px" className="text-gray-300">{skill}</Text>
            </Flex>
          </Grid.Col>
        ))}
      </Grid>
    </Paper>
  )
}

export default CourseSkillsContainer;
