import React, { useState } from "react";
import { IconButton } from "@mui/material";
import PaletteIcon from "@mui/icons-material/Palette";
import { ColorPicker } from "antd";
import { useThemeColor } from "../../../provider/components/DynamicThemeProvider";

export const ThemeColorPicker = () => {
  const { color, setColor } = useThemeColor();
  const [open, setOpen] = useState(false);

  return (
    <ColorPicker
      open={open}
      value={color}
      onChange={(c) => setColor(c.toHexString())}
      onOpenChange={(nextOpen) => setOpen(nextOpen)} // auto close when clicking outside
      showText={false}
      trigger="click"
      placement="bottomRight"
    >
      <IconButton
        onClick={() => setOpen((prev) => !prev)}
        sx={{
          color,
          "&:hover": {
            color,
          },
        }}
      >
        <PaletteIcon />
      </IconButton>
    </ColorPicker>
  );
};
