import { z } from "zod";

export function createSafeStringValidator(
  error = "Invalid input, the text should only contain letters (A-Z, a-z), numbers (0-9), and the following special characters: #@%$&*^()_-+=`'\".,/\\| . Please remove any unsupported characters and try again."
) {
  // eslint-disable-next-line no-useless-escape
  return z
    .string()
    .regex(/^[A-Za-z0-9#@%$&*^()_\-+=`'".,\/\\| ]+$/, { message: error });
}
export function createSafeStringValidatorWithAlphabetNumber(
  error = "Invalid input, only alphabets (A-Z, a-z) and numbers (0-9) are allowed. Please remove any unsupported characters and try again."
) {
  return z.string().regex(/^[A-Za-z0-9\s]*$/, { message: error });
}
export function createSafeStringValidatorDescription(
  field = "Description",
  error = "Invalid input, the text should not be empty",
  maxLength = 1000,
  minLength = 2
) {
  return z
    .string()
    .regex(/\S+/, { message: error }) // to allow all non space characters
    .min(minLength, {
      message: `${field} should have at least ${minLength} letters`,
    })
    .max(maxLength, {
      message: `${field} should have less then ${maxLength} letters`,
    })
    .superRefine((val, ctx) => {
      if (val.includes("<") || val.includes(">")) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `${field} must not contain following characters < >`,
        });
      }
    });
  // .regex(/^[\s\S]*$/, { message: error });
}

export function createSafeStringValidatorOptionalDescription(
  field = "Description",
  maxLength = 1000
) {
  return z
    .string()
    .min(0)
    .max(maxLength, {
      message: `${field} should have less then ${maxLength} letters`,
    })
    .default("")
    .nullable()
    .optional()
    .nullish()
    .superRefine((val, ctx) => {
      if (val?.includes("<") || val?.includes(">")) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `${field} must not contain following characters < >`,
        });
      }
    });
}

export function createSafeStringWithOutNumberValidator(
  error = "Invalid input, the text should only contain letters (A-Z, a-z), ' and spaces. Please remove any unsupported characters and try again."
) {
  return z.string().regex(/^[A-Za-z ']+$/, { message: error });
}

export function createSafeEmail() {
  return z
    .string()
    .regex(
      /^[a-zA-Z][a-zA-Z0-9._%+-]*@[a-zA-Z0-9][a-zA-Z0-9.-]*\.[a-zA-Z]{2,}$/,
      "Please enter a valid email"
    )
    .email({ message: "Please enter a valid email" })
    .superRefine((val, ctx) => {
      // Check for empty string
      if (val.length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Please enter a valid email",
        });
        return;
      }

      // Check for domain without dot (e.g., test@com)
      const [, domain] = val.split("@");
      if (domain && !domain.includes(".")) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Invalid email address.",
        });
        return;
      }

      // Check minimum length of parts
      const [localPart, domainPart] = val.split("@");
      if (localPart.length < 1 || (domainPart && domainPart.length < 4)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Email parts are too short",
        });
      }
    });
}
