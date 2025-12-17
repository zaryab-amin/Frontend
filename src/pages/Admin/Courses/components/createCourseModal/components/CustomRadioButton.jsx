import { Radio, RadioGroup } from "@mantine/core";
import { createStyles } from "@mantine/styles";
import { useState } from "react";

// Create reusable styles
const useStyles = createStyles((theme, { selectedColor }) => ({
  radio: {
    border: "1px solid transparent",
    borderRadius: theme.radius.md,
    padding: "10px 20px",
    cursor: "pointer",
    transition: "border-color 0.2s, background-color 0.2s",

    "&:hover": {
      backgroundColor: theme.colors.gray[1],
    },
  },

  selected: {
    backgroundColor: selectedColor
      ? theme.colors[selectedColor][0]
      : theme.colors.violet[0],
    borderColor: selectedColor
      ? theme.colors[selectedColor][6]
      : theme.colors.violet[6],
    color: selectedColor
      ? theme.colors[selectedColor][7]
      : theme.colors.violet[7],
  },

  icon: {
    marginRight: theme.spacing.xs,
  },
}));

// Reusable Component
export function SelectableRadioGroup({
  label,
  options,
  selectedColor = "violet",
  value: propValue,
  onChange,
}) {
  const { classes, cx } = useStyles({ selectedColor });
  const [value, setValue] = useState(propValue || options[0]?.value);

  const handleChange = (newValue) => {
    setValue(newValue);
    if (onChange) onChange(newValue); // Call the onChange callback if provided
  };

  return (
    <RadioGroup label={label} value={value} onChange={handleChange} required>
      {options.map((option) => (
        <Radio
          key={option.value}
          value={option.value}
          label={
            <div className="flex items-center">
              {option.icon && (
                <option.icon className={classes.icon} size={20} />
              )}
              {option.label}
            </div>
          }
          className={cx(classes.radio, {
            [classes.selected]: value === option.value,
          })}
        />
      ))}
    </RadioGroup>
  );
}
