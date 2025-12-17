import { ActionIcon, Box, Group, Image, Text } from "@mantine/core";
import { IconVideo } from "@tabler/icons-react";
import { DataTable } from "mantine-datatable";
import dayjs from "dayjs";
import IconDelete from "../../../../assets/assets/IconDelete.svg";
import IconCalendar from "../../../../assets/assets/IconCalendar.svg";

const VideoTable = ({ videoSrc, isLectureVideoDeletePending, onVideoDelete }) => {

  const title = (_title) => (
    <Text fw={500} size="14px" c="#FFFFFF">
      {_title}
    </Text>
  );
  return (
    <Box className="w-full">
      <DataTable
        minHeight="60px"
        mt="xl"
        records={[videoSrc]}
        style={{
          borderRadius: 8,
          overflow: "hidden",
          border: "1px solid #7E7E86",
          backgroundColor: "transparent ",
        }}
        styles={{
          root: {
            backgroundColor: "transparent",
          },
          table: {
            backgroundColor: "transparent",
          },
          header: {
            fontSize: 14,
            color: "#FFFFFF",
            backgroundColor: "#42728A",
          },
          row: {
            backgroundColor: "transparent",
            "&:hover": {
              backgroundColor: "#1A1A1C",
            },
          },
        }}
        columns={[
          {
            title: title("Filename"),
            width: 300,
            accessor: "fileName",
            render: (record) => (
              <Text py={20} size="14px" c="#FFFFFF" fw={500}>
                {record?.fileName}
              </Text>
            )
          },
          {
            accessor: "type",
            title: title("Type"),
            width: 200,
            render: () => (
              <Text py={20} size="14px" c="#FFFFFF" fw={500}>
                Video
              </Text>
            )
          },
          {
            title: title("Status"),
            accessor: "status",
            width: 200,
            render: (record) => (
              <Group py={20} gap={5} noWrap>
                <IconVideo size={18} color="#42728A" />
                <Text size="sm" c="#FFFFFF">{record?.status}</Text>
              </Group>
            )
          },
          {
            title: title("Date"),
            accessor: "createdAt",
            width: 200,
            render: (record) => (
              <Group py={20} gap={5} noWrap>
                <Image src={IconCalendar} />
                <Text size="14px" c="#FFFFFF" fw={500}>
                  {dayjs(record?.createdAt).format("MMM DD, YYYY")}
                </Text>
              </Group>
            )
          },
          {
            width: 170,
            title: title("Action"),
            accessor: "actions",
            textAlign: "center",
            render: (record) => (
              <Group py={20} gap={0} noWrap justify="center">
                <ActionIcon
                  variant="transparent"
                  loading={isLectureVideoDeletePending}
                  onClick={() => onVideoDelete(record?._id)}
                >
                  <Image src={IconDelete} />
                </ActionIcon>
              </Group>
            ),
          },
        ]}
      />
    </Box >
  )
}

export default VideoTable;
