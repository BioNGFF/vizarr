import { Add, ChevronLeft, ChevronRight, Fullscreen, GitHub, HighlightAlt, PanTool, Remove } from "@mui/icons-material";
import { ExpandMore } from "@mui/icons-material";
import { Box, Divider, IconButton, Tooltip, Typography } from "@mui/material";
import { useAtom, useAtomValue, useSetAtom } from "jotai";
import * as React from "react";

import { version } from "../../../package.json";

import { SourceDataContext, useViewState } from "../hooks";
import { firstLayerFitAtom, interactionModeAtom, panelInsetAtom, sourceInfoAtomAtoms } from "../state";
import { tokens } from "../theme";
import { REPOSITORY_URL } from "../utils";
import LayerController from "./LayerController";
import VizarrLogo from "./VizarrLogo";

/** Height of the fade at a scrollable edge, in CSS pixels. */
const FADE = 14;

/** Tallest the scroll area may get before the list starts scrolling. */
const MAX_HEIGHT = 500;

/**
 * Vertical space the panel occupies outside the scroll area: the 5px top
 * offset, the ~24px collapse button, 5px of bottom padding, and enough margin
 * that the panel never sits flush against the bottom of the window.
 *
 * `dvh` rather than `vh` so a mobile browser's retracting URL bar doesn't push
 * the panel off-screen.
 */
const PANEL_CHROME = 60;

/**
 * Tracks whether a scroll container has content hidden above or below.
 *
 * Observes the content wrapper as well as the container: collapsing a layer or
 * adding a channel changes `scrollHeight` without resizing either the container
 * or the window, so a resize listener alone would go stale.
 */
function useScrollOverflow() {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const contentRef = React.useRef<HTMLDivElement>(null);
  const [overflow, setOverflow] = React.useState({ up: false, down: false });

  const sync = React.useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    const { scrollTop, scrollHeight, clientHeight } = el;
    // 1px of slack: fractional layout leaves scrollTop a hair short of the end.
    const up = scrollTop > 1;
    const down = scrollTop + clientHeight < scrollHeight - 1;
    // Bail on an unchanged result; this runs on every scroll event.
    setOverflow((prev) => (prev.up === up && prev.down === down ? prev : { up, down }));
  }, []);

  React.useEffect(() => {
    sync();
    const observer = new ResizeObserver(sync);
    if (containerRef.current) observer.observe(containerRef.current);
    if (contentRef.current) observer.observe(contentRef.current);
    return () => observer.disconnect();
  }, [sync]);

  const scrollDown = React.useCallback(() => {
    // Overlap by a fifth of a page so you keep your place across the jump.
    const el = containerRef.current;
    el?.scrollBy({ top: el.clientHeight * 0.8, behavior: "smooth" });
  }, []);

  return { containerRef, contentRef, onScroll: sync, scrollDown, ...overflow };
}

/** Masks out the edges that have more content behind them, and only those. */
function edgeMask(up: boolean, down: boolean) {
  if (!up && !down) return undefined;
  const top = up ? `transparent 0, #000 ${FADE}px` : "#000 0";
  const bottom = down ? `#000 calc(100% - ${FADE}px), transparent 100%` : "#000 100%";
  return `linear-gradient(to bottom, ${top}, ${bottom})`;
}

/** Zoom applied per press of the zoom in/out buttons. */
const ZOOM_STEP = 0.5;

function Menu({ open, enableSelectTool = false }: { open?: boolean; enableSelectTool?: boolean }) {
  const sourceAtoms = useAtomValue(sourceInfoAtomAtoms);
  const [hidden, toggle] = React.useReducer((v) => !v, !(open ?? true));
  const { containerRef, contentRef, onScroll, scrollDown, up, down } = useScrollOverflow();
  const mask = edgeMask(up, down);

  // Measured rather than taken from the token, because the width is responsive and
  // animates as the panel collapses. Fitting an image reads this so the image lands in
  // the space the panel leaves, not behind it.
  const panelRef = React.useRef<HTMLDivElement | null>(null);
  const setPanelInset = useSetAtom(panelInsetAtom);
  React.useEffect(() => {
    const element = panelRef.current;
    if (!element) {
      return;
    }
    const observer = new ResizeObserver(([entry]) => setPanelInset(entry.contentRect.width));
    observer.observe(element);
    return () => {
      observer.disconnect();
      // The panel is gone, so nothing is covered any more.
      setPanelInset(0);
    };
  }, [setPanelInset]);
  const [interactionMode, setInteractionMode] = useAtom(interactionModeAtom);
  const [, setViewState] = useViewState();
  const fitViewState = useAtomValue(firstLayerFitAtom);

  const zoomBy = (delta: number) =>
    setViewState((current) => (current ? { ...current, zoom: current.zoom + delta } : current));

  const railButtonSx = {
    color: "common.white",
    border: `1px solid ${tokens.rail.border}`,
    borderRadius: `${tokens.rail.radius}px`,
    backgroundColor: tokens.rail.background,
    "&:hover": {
      backgroundColor: tokens.rail.hover,
    },
  };

  // Buttons grouped into one bordered stack, so only the group carries the outline.
  const railGroupSx = {
    display: "flex",
    flexDirection: "column",
    border: `1px solid ${tokens.rail.border}`,
    borderRadius: `${tokens.rail.radius}px`,
    overflow: "hidden",
    marginTop: "10px",
  };
  const railGroupButtonSx = { ...railButtonSx, width: "100%", border: 0, borderRadius: 0 };
  const railDividerSx = { borderBottom: `1px solid ${tokens.rail.border}` };
  return (
    <Box
      sx={{
        zIndex: 1,
        position: "absolute",
        left: 0,
        top: 0,
        bottom: 0,
        display: "flex",
        alignItems: "flex-start",
        gap: 0,
        pointerEvents: "none",
      }}
    >
      <Box
        ref={panelRef}
        sx={{
          pointerEvents: "auto",
          width: hidden ? 0 : tokens.layout.panelWidth,
          transition: "width 220ms ease",
          overflow: "hidden",
          height: "100%",
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            height: "100%",
            width: tokens.layout.panelWidth,
            backgroundColor: tokens.panel.background,
            borderRight: `2px solid ${tokens.panel.border}`,
            boxShadow: `inset -1px 0 0 ${tokens.panel.inset}`,
          }}
          aria-hidden={hidden}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.75, px: 1, py: 0.5 }}>
            <VizarrLogo size={20} />
            <Typography variant="subtitle2" sx={{ fontWeight: 700, letterSpacing: "0.08em" }}>
              VIZARR
            </Typography>
            {/* flex sits here rather than on the wordmark, so the version stays next to
                it and the spare width still pushes the actions to the right. */}
            <Typography variant="caption" sx={{ flex: 1, color: "text.secondary" }}>
              v{version}
            </Typography>
            <Tooltip title="View on GitHub">
              <IconButton
                component="a"
                href={REPOSITORY_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View vizarr on GitHub"
              >
                <GitHub />
              </IconButton>
            </Tooltip>
          </Box>
          <Divider />
          <Box
            sx={{
              position: "relative",
              p: 1,
              flex: 1,
              minHeight: 0,
              overflow: "hidden",
            }}
          >
            <Box
              ref={containerRef}
              onScroll={onScroll}
              sx={{
                maxHeight: `min(${MAX_HEIGHT}px, calc(100dvh - ${PANEL_CHROME}px))`,
                overflowX: "hidden",
                overflowY: "auto",
                "&::-webkit-scrollbar": { display: "none" },
                scrollbarWidth: "none",
                display: "flex",
                flexDirection: "column",
                maskImage: mask,
                WebkitMaskImage: mask,
              }}
            >
              <div ref={contentRef} style={{ display: "flex", flexDirection: "column" }}>
                {sourceAtoms.map((sourceAtom) => (
                  <SourceDataContext.Provider key={`${sourceAtom}`} value={sourceAtom}>
                    <LayerController />
                  </SourceDataContext.Provider>
                ))}
              </div>
            </Box>
            {down && (
              <button
                type="button"
                aria-label="Scroll down for more layers"
                onClick={scrollDown}
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  bottom: 0,
                  height: FADE + 4,
                  display: "flex",
                  alignItems: "flex-end",
                  justifyContent: "center",
                  border: "none",
                  padding: 0,
                  background: "transparent",
                  color: "rgba(255, 255, 255, 0.85)",
                  cursor: "pointer",
                  lineHeight: 0,
                }}
              >
                <ExpandMore style={{ fontSize: 16 }} />
              </button>
            )}
          </Box>
        </Box>
      </Box>
      <Box
        sx={{
          pointerEvents: "auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          p: 1,
          backgroundColor: "transparent",
        }}
      >
        <IconButton
          sx={railButtonSx}
          onClick={toggle}
          aria-label={hidden ? "Expand spatial controls" : "Collapse spatial controls"}
        >
          {hidden ? <ChevronRight /> : <ChevronLeft />}
        </IconButton>
        {/* Only shown when a host plugin consumes the mode, so there is no inert tool. */}
        {enableSelectTool && (
          <Box sx={railGroupSx}>
            <Tooltip title="Pan" placement="right">
              <IconButton
                sx={{
                  ...railGroupButtonSx,
                  ...railDividerSx,
                  backgroundColor: interactionMode === "pan" ? tokens.rail.active : tokens.rail.background,
                }}
                onClick={() => setInteractionMode("pan")}
                aria-label="Pan the image"
                aria-pressed={interactionMode === "pan"}
              >
                <PanTool />
              </IconButton>
            </Tooltip>
            <Tooltip title="Select region of interest" placement="right">
              <IconButton
                sx={{
                  ...railGroupButtonSx,
                  backgroundColor: interactionMode === "select" ? tokens.rail.active : tokens.rail.background,
                }}
                onClick={() => setInteractionMode("select")}
                aria-label="Select a region of interest"
                aria-pressed={interactionMode === "select"}
              >
                <HighlightAlt />
              </IconButton>
            </Tooltip>
          </Box>
        )}
        <Box sx={railGroupSx}>
          <Tooltip title="Zoom in" placement="right">
            <IconButton
              sx={{ ...railGroupButtonSx, ...railDividerSx }}
              onClick={() => zoomBy(ZOOM_STEP)}
              aria-label="Zoom in"
            >
              <Add />
            </IconButton>
          </Tooltip>
          <Tooltip title="Zoom out" placement="right">
            <IconButton
              sx={{ ...railGroupButtonSx, ...railDividerSx }}
              onClick={() => zoomBy(-ZOOM_STEP)}
              aria-label="Zoom out"
            >
              <Remove />
            </IconButton>
          </Tooltip>
          <Tooltip title="Fit image to view" placement="right">
            {/* A disabled button fires no events, so Tooltip has nothing to listen on and
                warns. The span is the wrapper MUI asks for; display:flex keeps it from
                changing the rail's layout. */}
            <span style={{ display: "flex" }}>
              <IconButton
                sx={railGroupButtonSx}
                disabled={!fitViewState}
                onClick={() => fitViewState && setViewState(() => fitViewState)}
                aria-label="Fit image to view"
              >
                <Fullscreen />
              </IconButton>
            </span>
          </Tooltip>
        </Box>
      </Box>
    </Box>
  );
}

export default Menu;
