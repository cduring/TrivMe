import { Controller } from "react-hook-form";
import { CATEGORIES } from "../utils/constants";
import FormRow from "./FormRow";
import { Input, Select, Textarea } from "./Input";
import VisibilityField from "./VisibilityField";

// Title, description, category and visibility. Takes the result of useForm.
export default function ShowFields({ form, disabled }) {
  const {
    register,
    control,
    formState: { errors },
  } = form;

  return (
    <>
      <FormRow label="Title" error={errors.title?.message}>
        <Input
          placeholder="The Ultimate 90s Quiz"
          disabled={disabled}
          aria-invalid={!!errors.title}
          {...register("title", { required: "Give your show a title" })}
        />
      </FormRow>
      <FormRow label="Description" error={errors.description?.message}>
        <Textarea
          rows={3}
          placeholder="What is this show about?"
          disabled={disabled}
          aria-invalid={!!errors.description}
          {...register("description", {
            required: "Tell players what it's about",
          })}
        />
      </FormRow>
      <FormRow label="Category">
        <Select
          disabled={disabled}
          className="w-full sm:max-w-80"
          {...register("category")}
        >
          {CATEGORIES.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </Select>
      </FormRow>
      <Controller
        name="isPrivate"
        control={control}
        render={({ field }) => (
          <VisibilityField
            isPrivate={field.value}
            onChange={field.onChange}
            disabled={disabled}
          />
        )}
      />
    </>
  );
}
