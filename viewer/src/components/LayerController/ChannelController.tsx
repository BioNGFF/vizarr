import { Box, Checkbox, Grid } from "@mui/material";
import React from "react";
import { useLayerState, useSourceData } from "../../hooks";
import ChannelHistogram from "./ChannelHistogram";
import ChannelOptions from "./ChannelOptions";
import RemoveChannelButton from "./RemoveChannelButton";
import { ControlLabel, DenseSlider, inlineIconButtonSx } from "./controls";

function ChannelController({ channelIndex }: { channelIndex: number }) {
  const [sourceData] = useSourceData();
  const [layer, setLayer] = useLayerState();

  const handleContrastChange = (_: Event, v: number | number[]) => {
    setLayer((prev) => {
      const contrastLimits = [...prev.layerProps.contrastLimits];
      contrastLimits[channelIndex] = v as [number, number];
      return { ...prev, layerProps: { ...prev.layerProps, contrastLimits } };
    });
  };
  const handleVisibilityChange = () => {
    setLayer((prev) => {
      const channelsVisible = [...prev.layerProps.channelsVisible];
      channelsVisible[channelIndex] = !channelsVisible[channelIndex];
      return { ...prev, layerProps: { ...prev.layerProps, channelsVisible } };
    });
  };

  const lp = layer.layerProps;

  // Material slider tries to sort in place. Need to copy.
  const value = [...lp.contrastLimits[channelIndex]];
  const color = `rgb(${lp.colormap ? [255, 255, 255] : lp.colors[channelIndex]})`;
  const on = lp.channelsVisible[channelIndex];
  const [min, max] = lp.contrastLimitsRange[channelIndex];

  const { channel_axis, names } = sourceData;
  const selection = lp.selections[channelIndex];
  const nameIndex = Number.isInteger(channel_axis) ? selection[channel_axis as number] : 0;
  const label = names[nameIndex];
  return (
    <>
      <Grid container justifyContent="space-between" wrap="nowrap">
        <Grid size={{ xs: 8 }}>
          <ControlLabel>{label}</ControlLabel>
        </Grid>
        <Grid size={{ xs: 3 }}>
          <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
            <RemoveChannelButton channelIndex={channelIndex} name={label} />
            <ChannelOptions channelIndex={channelIndex} />
          </Box>
        </Grid>
      </Grid>
      <Grid container justifyContent="space-between">
        <Grid size={{ xs: 2 }}>
          <Checkbox
            checked={on}
            onChange={handleVisibilityChange}
            sx={{ ...inlineIconButtonSx, color, "&.Mui-checked": { color } }}
            inputProps={{ "aria-label": `Toggle channel ${label}` }}
          />
        </Grid>
        <Grid size={{ xs: 10 }}>
          {/* Shares the cell with the slider, so its extent matches the rail. */}
          <ChannelHistogram channelIndex={channelIndex} />
          <DenseSlider value={value} onChange={handleContrastChange} min={min} max={max} step={0.01} sx={{ color }} />
        </Grid>
      </Grid>
    </>
  );
}

export default ChannelController;
