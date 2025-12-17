import { TextInput } from "@mantine/core";
import { IconSearch } from "@tabler/icons-react";

export default function SearchInput({
  placeholder = "Search...",
  value = "",
  onChange,
}) {
  return (
    <TextInput
      placeholder={placeholder}
      leftSection={<IconSearch size={18} color={"#d1d5db"} />}
      radius="xl"
      size="sm"
      value={value}
      h={40}
      onChange={onChange}
      // className={`border-[1px] border-[#4b4b4b] rounded-2xl`}
      styles={{
        input: {
      //     backgroundColor: "#3a3a3a",
          width: "300px",
      //     color: "#d1d5db",
      //     paddingLeft: "40px",
          fontSize: "14px",
      //   },
      //   section: {
      //     // width: "40px",
        },
      }}
    />
  );
}
