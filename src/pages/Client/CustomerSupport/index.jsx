import React from "react";
import {
  Box,
  Card,
  Text,
  Group,
  Divider,
  Flex,
  Avatar,
  ActionIcon,
} from "@mantine/core";
import { IconPhone, IconMail } from "@tabler/icons-react";

const ContactInformation = () => {
  return (
    <Card p="xl" radius="md" withBorder className="bg-card">
      <Text fw={700} size="lg" mb="xl">
        Contact Information
      </Text>

      <Flex gap="md" mb="xl">
        <Avatar color="gray" radius="md" bg="#f0f0f7" size="md">
          <IconMail size={20} color="#6c6179" />
        </Avatar>
        <Box>
          <Text fw={600} size="sm">
            Email Support
          </Text>
          <Text size="sm" color="#6c6179">
            info@prescientassurance.com
          </Text>
          <Text size="xs" color="#6c6179">
            We aim to respond within 24 hours
          </Text>
        </Box>
      </Flex>

      <Divider my="md" />

      <Box>
        <Text fw={600} size="sm" mb="sm">
          Connect With Us
        </Text>
        <Group>
          <ActionIcon
            variant="outline"
            radius="xl"
            size="lg"
            color="#0077B5"
            className="border-2"
            onClick={() =>
              window.open(
                "https://www.linkedin.com/company/prescientsecurity/posts/?feedView=all",
                "_blank"
              )
            }
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 448 512"
            >
              <path
                fill="#0077B5"
                d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z"
              />
            </svg>
          </ActionIcon>
        </Group>
      </Box>
    </Card>
  );
};

export default ContactInformation;
