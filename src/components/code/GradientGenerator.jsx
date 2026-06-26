import { useState } from "react";
import { RefreshCw, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";

const GRADIENT_DIRECTIONS = [
  { value: "to top", label: "Top" },
  { value: "to right top", label: "Right top" },
  { value: "to right", label: "Right" },
  { value: "to right bottom", label: "Right bottom" },
  { value: "to bottom", label: "Bottom" },
  { value: "to left bottom", label: "Left bottom" },
  { value: "to left", label: "Left" },
  { value: "to left top", label: "Left top" },
];

function GradientGenerator() {
  const [direction, setDirection] = useState("to left top");
  const [color1, setColor1] = useState("#5665E9");
  const [color2, setColor2] = useState("#A271F8");
  const [copied, setCopied] = useState(false);

  // Generate Random Color
  const getRandomColor = () => {
    const randomHex = Math.floor(Math.random() * 0xffffff)
      .toString(16)
      .padStart(6, "0");
    return `#${randomHex}`;
  };

  // Refresh Colors
  const generateRandomGradient = () => {
    setColor1(getRandomColor());
    setColor2(getRandomColor());
  };

  // Current Gradient
  const gradient = `linear-gradient(${direction}, ${color1}, ${color2})`;

  // CSS Code
  const cssCode = `background: ${gradient};`;

  // Copy Code
  const copyCode = async () => {
    await navigator.clipboard.writeText(cssCode);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 1600);
  };

  return (
    <div className="min-h-screen bg-violet-500 flex items-center justify-center px-4">
      <Card className="w-full max-w-md shadow-xl">
        <CardContent className="p-6">
          {/* Gradient Box */}
          <div
            className="h-56 rounded-md border"
            style={{ background: gradient }}
          />

          {/* Options */}
          <div className="flex justify-between gap-6 mt-6">
            {/* Direction */}
            <div className="flex-1">
              <p className="mb-2 font-medium">Direction</p>
              <Select value={direction} onValueChange={setDirection}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {GRADIENT_DIRECTIONS.map(({ value, label }) => (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Colors */}
            <div className="flex-1">
              <p className="mb-2 font-medium">Colors</p>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={color1}
                  onChange={(e) => setColor1(e.target.value)}
                  className="w-full h-10 cursor-pointer rounded border"
                />
                <input
                  type="color"
                  value={color2}
                  onChange={(e) => setColor2(e.target.value)}
                  className="w-full h-10 cursor-pointer rounded border"
                />
              </div>
            </div>
          </div>

          {/* CSS Output */}
          <Textarea
            value={cssCode}
            readOnly
            className="mt-6 resize-none"
          />

          {/* Buttons */}
          <div className="flex gap-3 mt-6">
            <Button
              variant="secondary"
              className="flex-1"
              onClick={generateRandomGradient}
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh Colors
            </Button>

            <Button className="flex-1" onClick={copyCode}>
              <Copy className="w-4 h-4 mr-2" />
              {copied ? "Code Copied" : "Copy Code"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default GradientGenerator;