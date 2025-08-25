"use client";
import { useState } from "react";
import { IconName, Button } from "@/shared/components";
import { cn } from "@/shared/utils";

interface Props {
  value: string;
  onChange?: (value: string) => void;
  className?: string;
}

export const icons = [
  "booK",
  "code",
  "description",
  "hobbies",
  "home",
  "workspace",
  "personal",
  "study",
  "trips",
  "work",
];

/* prettier-ignore */
export const PickerIcon = ({ value, onChange, className }: Props) => {
  const [selected, setSelected] = useState<string>(value);

  const handleSelect = (value: string) => {
    setSelected(value);
    onChange!(value);
  };

  return (
    <div className={cn("flex w-full flex-row flex-wrap gap-2 mt-1 md:justify-around", className)}>
      {icons.map((iconName) => {
        const isSelected = selected === iconName;
        return (
          <Button
            key={iconName}
            type="button"
            variant={isSelected ? "primary" : "outline"}
            icon={iconName as IconName}
            size="icon"
            className={cn("size-12 shrink-0", isSelected && "ring-primary ring-2 ring-offset-1")}
            onClick={() => handleSelect(iconName)}
          />
        );
      })}
    </div>
  );
};
