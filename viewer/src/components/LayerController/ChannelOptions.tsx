import { MoreVert } from "@mui/icons-material";
import {
  Box,
  Button,
  IconButton,
  NativeSelect,
  Paper,
  Popover,
  Stack,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import { useState } from "react";
import type { ChangeEvent, MouseEvent } from "react";
import { DEFAULT_AUTO_CONTRAST_QUANTILES, maxValue, percentiles } from "../../histogram";
import { useLayerState, useSourceData } from "../../hooks";
import { useChannelHistogram } from "../../hooks/useChannelHistogram";
import type { HistogramScale } from "../../state";
import ColorPalette from "./ColorPalette";
import { DenseInput, SectionHeading, denseSelectSx, popoverPaperSx } from "./controls";

interface Props {
  channelIndex: number;
}

function ChannelOptions({ channelIndex }: Props) {
  const [sourceData] = useSourceData();
  const [layer, setLayer] = useLayerState();
  const [anchorEl, setAnchorEl] = useState<null | Element>(null);
  // Same cache key as the sparkline, so opening the popover issues no new fetch.
  const { histogram } = useChannelHistogram(channelIndex);
  const { channel_axis, names } = sourceData;

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleColorChange = (rgb: [number, number, number]) => {
    setLayer((prev) => {
      const colors = [...prev.layerProps.colors];
      colors[channelIndex] = rgb;
      return { ...prev, layerProps: { ...prev.layerProps, colors } };
    });
  };

  const handleContrastLimitChange = (event: ChangeEvent<HTMLInputElement>) => {
    const targetId = event.target.id;
    let value = +event.target.value;

    // Only let positive values
    if (value < 0) value = 0;

    setLayer((prev) => {
      // Need to move sliders in if contrast limits are narrower
      const contrastLimitsRange = [...prev.layerProps.contrastLimitsRange];
      const contrastLimits = [...prev.layerProps.contrastLimits];

      const [cmin, cmax] = contrastLimitsRange[channelIndex];
      const [smin, smax] = contrastLimits[channelIndex];

      // Calculate climit update
      const [umin, umax] = targetId === "min" ? [value, cmax] : [cmin, value];

      // Update sliders if needed
      if (umin > smin) contrastLimits[channelIndex] = [umin, smax];
      if (umax < smax) contrastLimits[channelIndex] = [smin, umax];

      // Update channel constrast limits range
      contrastLimitsRange[channelIndex] = [umin, umax];

      return {
        ...prev,
        layerProps: { ...prev.layerProps, contrastLimits, contrastLimitsRange },
      };
    });
  };

  const handleAutoContrast = () => {
    if (!histogram || histogram.total === 0) return;
    const [lo, hi] = percentiles(histogram, DEFAULT_AUTO_CONTRAST_QUANTILES);

    setLayer((prev) => {
      const contrastLimits = [...prev.layerProps.contrastLimits];
      const contrastLimitsRange = [...prev.layerProps.contrastLimitsRange];
      const [rmin, rmax] = contrastLimitsRange[channelIndex];

      // Widen the slider domain to cover the data rather than clamping into it.
      // Clamping would make this a no-op whenever omero metadata declares a
      // narrow window (e.g. [0, 255]) over wider data.
      const nmin = Math.min(rmin, histogram.min);
      const nmax = Math.max(rmax, maxValue(histogram));

      // viv needs min < max; a flat plane would otherwise render black.
      let [umin, umax] = [lo, hi];
      if (!(umax > umin)) {
        umin = nmin;
        umax = Math.min(nmax, nmin + (histogram.binWidth || 1));
        if (!(umax > umin)) umax = umin + 1;
      }

      contrastLimitsRange[channelIndex] = [nmin, nmax];
      contrastLimits[channelIndex] = [umin, umax];
      return { ...prev, layerProps: { ...prev.layerProps, contrastLimits, contrastLimitsRange } };
    });
  };

  const handleHistogramScaleChange = (_: MouseEvent<HTMLElement>, value: HistogramScale | null) => {
    // An exclusive ToggleButtonGroup reports null when the active button is re-clicked.
    if (!value) return;
    setLayer((prev) => ({ ...prev, histogramScale: value }));
  };
  const handleSelectionChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setLayer((prev) => {
      const selections = [...prev.layerProps.selections];
      const channelSelection = [...selections[channelIndex]];
      if (Number.isInteger(channel_axis)) {
        channelSelection[channel_axis as number] = +event.target.value;
        selections[channelIndex] = channelSelection;
      }
      return { ...prev, layerProps: { ...prev.layerProps, selections } };
    });
  };

  const open = Boolean(anchorEl);
  const id = open ? `channel-${channelIndex}-${sourceData.name}-options` : undefined;
  const [min, max] = layer.layerProps.contrastLimitsRange[channelIndex];

  return (
    <>
      <IconButton
        onClick={handleClick}
        aria-describedby={id}
        style={{
          backgroundColor: "transparent",
          padding: 0,
          zIndex: 2,
          cursor: "pointer",
        }}
      >
        <MoreVert />
      </IconButton>
      <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "left",
        }}
      >
        <Paper sx={{ ...popoverPaperSx, width: 240 }}>
          <Stack spacing={1.5}>
            <Box>
              <SectionHeading>selection</SectionHeading>
              <NativeSelect
                fullWidth
                sx={denseSelectSx}
                id={`layer-${sourceData.name}-channel-select`}
                onChange={handleSelectionChange}
                value={layer.layerProps.selections[channelIndex][channel_axis as number]}
              >
                {names.map((name, i) => (
                  <option value={i} key={name}>
                    ({i}) {name}
                  </option>
                ))}
              </NativeSelect>
            </Box>

            <Box>
              <SectionHeading>contrast limits</SectionHeading>
              <Box sx={{ display: "flex", gap: 1 }}>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="caption" sx={{ color: "text.secondary", display: "block" }}>
                    min
                  </Typography>
                  <DenseInput
                    value={min}
                    onChange={handleContrastLimitChange}
                    type="number"
                    id="min"
                    sx={{ width: "100%" }}
                  />
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="caption" sx={{ color: "text.secondary", display: "block" }}>
                    max
                  </Typography>
                  <DenseInput
                    value={max}
                    onChange={handleContrastLimitChange}
                    type="number"
                    id="max"
                    sx={{ width: "100%" }}
                  />
                </Box>
              </Box>
              <Button
                fullWidth
                onClick={handleAutoContrast}
                disabled={!histogram || histogram.total === 0}
                size="small"
                sx={{ mt: 1 }}
              >
                Auto contrast (1-99%)
              </Button>
              <ToggleButtonGroup
                exclusive
                fullWidth
                size="small"
                value={layer.histogramScale}
                onChange={handleHistogramScaleChange}
                sx={{ mt: 1 }}
              >
                <ToggleButton value="log">Log</ToggleButton>
                <ToggleButton value="linear">Linear</ToggleButton>
              </ToggleButtonGroup>
            </Box>

            <Box>
              <SectionHeading>colour</SectionHeading>
              <ColorPalette handleChange={handleColorChange} />
            </Box>
          </Stack>
        </Paper>
      </Popover>
    </>
  );
}

export default ChannelOptions;
