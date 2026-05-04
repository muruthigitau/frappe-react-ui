import { Command, CommandInput, CommandItem } from "@/components/ui/command";
import { useFrappeGetDocList } from "frappe-react-sdk";
import { useState } from "react";

export function LinkField({ doctype, value, onChange }) {
  const { data } = useFrappeGetDocList(doctype, {
    fields: ["name"],
    limit: 10,
  });

  const [open, setOpen] = useState(false);

  return (
    <div>
      <Command>
        <CommandInput
          placeholder={`Search ${doctype}`}
          onFocus={() => setOpen(true)}
        />

        {open &&
          data?.map((row) => (
            <CommandItem
              key={row.name}
              onSelect={() => {
                onChange?.(row.name);
                setOpen(false);
              }}
            >
              {row.name}
            </CommandItem>
          ))}
      </Command>
    </div>
  );
}
