import { ExpandMore } from "@mui/icons-material";
import { AccordionSummary, Box, Typography } from "@mui/material";
import { useLayerState, useSourceData } from "../../hooks";
import { tokens } from "../../theme";
import LayerFitToViewportButton from "./LayerFitToViewportButton";
import LayerInfoButton from "./LayerInfoButton";
import LayerVisibilityButton from "./LayerVisibilityButton";

const ROW_HEIGHT = 28;
const ICON_SIZE = 16;

function Header({ name }: { name: string }) {
  const [sourceData] = useSourceData();
  const [layer] = useLayerState();
  const label = `layer-controller-${sourceData.id}`;
  const nChannels = layer.layerProps.selections.length;
  return (
    <AccordionSummary
      aria-controls={label}
      id={label}
      expandIcon={<ExpandMore />}
      sx={{
        px: 0.5,
        minHeight: ROW_HEIGHT,
        backgroundColor: tokens.rail.hover,
        "&:hover": { backgroundColor: tokens.rail.active },
        borderBottom: `1px solid ${tokens.rail.border}`,
        "&.Mui-expanded": { minHeight: ROW_HEIGHT },
        flexDirection: "row-reverse",
        gap: 0.5,
        "& .MuiAccordionSummary-expandIconWrapper .MuiSvgIcon-root": { fontSize: ICON_SIZE },
        "& .MuiAccordionSummary-content": {
          m: 0,
          display: "flex",
          alignItems: "center",
          gap: 0.25,
          minWidth: 0,
          "&.Mui-expanded": { m: 0 },
        },
        "& .MuiIconButton-root": { p: 0.5 },
        "& .MuiIconButton-root .MuiSvgIcon-root": { fontSize: ICON_SIZE },
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", flex: 1, minWidth: 0, gap: 0.5 }}>
        <Typography variant="body2" noWrap sx={{ flex: 1, minWidth: 0 }}>
          {name}
        </Typography>
        <Typography
          variant="caption"
          title={`${nChannels} channel${nChannels === 1 ? "" : "s"}`}
          sx={{ flexShrink: 0, opacity: 0.65 }}
        >
          {nChannels} ch
        </Typography>
      </Box>
      <Box
        sx={{ display: "flex", alignItems: "center", gap: 0.25 }}
        onClick={(event) => event.stopPropagation()}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <LayerVisibilityButton />
        <LayerFitToViewportButton />
        <LayerInfoButton />
      </Box>
    </AccordionSummary>
  );
}

export default Header;
