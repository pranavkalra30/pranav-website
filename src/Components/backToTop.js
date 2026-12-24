import * as React from "react";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import CssBaseline from "@mui/material/CssBaseline";
import GlobalStyles from "@mui/material/GlobalStyles";
import useScrollTrigger from "@mui/material/useScrollTrigger";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Fab from "@mui/material/Fab";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import Slide from "@mui/material/Slide";

function ScrollTop(props) {
  const { children, window } = props;
  // Note that you normally won't need to set the window ref as useScrollTrigger
  // will default to window.
  // This is only being set here because the demo is in an iframe.
  const trigger = useScrollTrigger({
    target: window ? window() : undefined,
    disableHysteresis: true,
    threshold: 400,
  });

  return (
    <Slide in={trigger} direction="up">
      <Box
        onClick={props.scrollToTop}
        role="presentation"
        sx={{ position: "fixed", bottom: 25, right: 25 }}
      >
        {children}
      </Box>
    </Slide>
  );
}

export default function BackToTop(props) {
  return (
    <React.Fragment>
      <CssBaseline />
      {/* CssBaseline paints <body> white (MUI's light default). iOS Safari
          tints its status bar and bottom toolbar from that color, so keep the
          page background dark everywhere. */}
      <GlobalStyles
        styles={{
          html: { backgroundColor: "#12141a", colorScheme: "dark" },
          body: { backgroundColor: "#12141a" },
        }}
      />

      <Toolbar id="back-to-top-anchor" />
      <Container></Container>
      <ScrollTop {...props}>
        <Fab
          aria-label="scroll back to top"
          variant={props.isMobile ? "circular" : "extended"}
          size={props.isMobile ? "medium" : "large"}
          sx={{
            backgroundColor: "rgb(255 255 255 / 0.5)",
            backdropFilter: "blur(5px)",
          }}
        >
          <KeyboardArrowUpIcon sx={{ mr: props.isMobile ? 0 : 1 }} />
          {!props.isMobile && (
            <Typography sx={{ textTransform: "none" }}>
              Back to the top
            </Typography>
          )}
        </Fab>
      </ScrollTop>
    </React.Fragment>
  );
}
