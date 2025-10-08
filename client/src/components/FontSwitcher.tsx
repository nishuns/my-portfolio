import { useState, useEffect } from "react";
import { Type } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const fonts = [
  { name: "Shadows Into Light", value: "font-shadows", label: "Shadows Into Light" },
  { name: "Inter", value: "font-inter", label: "Inter" },
  { name: "Poppins", value: "font-poppins", label: "Poppins" },
  { name: "Montserrat", value: "font-montserrat", label: "Montserrat" },
  { name: "Playfair Display", value: "font-playfair", label: "Playfair Display" },
];

export default function FontSwitcher() {
  const [currentFont, setCurrentFont] = useState("font-shadows");

  useEffect(() => {
    const savedFont = localStorage.getItem("preferred-font");
    if (savedFont) {
      setCurrentFont(savedFont);
      document.documentElement.className = savedFont;
    } else {
      document.documentElement.className = "font-shadows";
    }
  }, []);

  const changeFont = (fontValue: string) => {
    setCurrentFont(fontValue);
    document.documentElement.className = fontValue;
    localStorage.setItem("preferred-font", fontValue);
  };

  const currentFontLabel = fonts.find(f => f.value === currentFont)?.label || "Shadows Into Light";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="relative"
          data-testid="button-font-switcher"
          aria-label="Change font"
        >
          <Type className="h-5 w-5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        {fonts.map((font) => (
          <DropdownMenuItem
            key={font.value}
            onClick={() => changeFont(font.value)}
            className={currentFont === font.value ? "bg-accent" : ""}
            data-testid={`option-font-${font.value}`}
          >
            <span className={font.value}>{font.label}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
