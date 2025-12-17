import { TextInput, ActionIcon, CopyButton, Tooltip } from "@mantine/core";
import { IconCopy, IconCheck } from "@tabler/icons-react";

function CopyInput({
  defaultValue = "",
  placeholder = "Text to copy",
  label = "Copy Input",
}) {
  return (
    <TextInput
      label={label}
      placeholder={placeholder}
      defaultValue={defaultValue}
      disabled
      rightSection={
        <CopyButton value={defaultValue} timeout={2000}>
          {({ copied, copy }) => (
            <Tooltip
              label={copied ? "Copied" : "Copy"}
              withArrow
              position="right"
            >
              <ActionIcon color={copied ? "teal" : "gray"} onClick={copy}>
                {copied ? (
                  <IconCheck size="1rem" stroke={1.5} />
                ) : (
                  <IconCopy size="1rem" stroke={1.5} />
                )}
              </ActionIcon>
            </Tooltip>
          )}
        </CopyButton>
      }
    />
  );
}

export default CopyInput;
