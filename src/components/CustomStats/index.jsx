import {
  Group,
  Paper,
  Text,
  SimpleGrid,
  Image,
  ThemeIcon,
  Card,
} from "@mantine/core";

export function StatsCard({ data, dataStats }) {
  const stats = data.map((stat) => {
    return (
      <Paper
        withBorder
        p="md"
        radius="md"
        key={stat.title}
        className="flex justify-between items-center rounded-2xl !bg-[var(--primaryBlue)] border border-[#4b4b4b]"
      >
        <Group align="center" spacing="sm">
          <div>
            <Text c="#e5e5e5" tt="uppercase" fw={700} fz="xs">
              {stat.title}
            </Text>
            <Text fw={700} fz="xl" c="#ffffff">
              {stat.value}
            </Text>
          </div>
        </Group>
        {stat.img ? (
          <Image src={stat.img} className="w-32 h-16" />
        ) : (
          <ThemeIcon size="xl" radius="md" color={stat.color}>
            <stat.icon size={28} />
          </ThemeIcon>
        )}
      </Paper>
    );
  });

  return (
    <div className="px-10 py-8 w-full">
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-4">
        {stats}
        {dataStats.map((stat, index) => (
          <Card
            key={index}
            className="bg-[var(--bgGrey)] border border-[#4b4b4b] rounded-2xl p-6 shadow-md transition-all duration-200 hover:bg-[#383838]"
          >
            <Group position="apart" noWrap>
              <Image src={stat.image} width={45} height={45} />
              <div>
                <Text className="text-white leading-9 text-2xl font-semibold">
                  {stat.value}
                </Text>
                <Text className="text-[#b0b0b0] text-[14px] leading-3 font-normal">
                  {stat.label}
                </Text>
              </div>
            </Group>
          </Card>
        ))}
      </div>
    </div>
  );
}
