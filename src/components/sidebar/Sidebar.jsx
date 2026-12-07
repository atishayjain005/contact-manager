import React, { useState, useEffect } from "react";
import { readContacts, clearContacts, STORAGE_KEY } from "../../contactStorage";
import Body from "../body/Body";
import {
  Drawer,
  Toolbar,
  Divider,
  Box,
  CssBaseline,
  AppBar,
  Typography,
  IconButton,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Button,
  Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { Routes, Route } from "react-router-dom";
import Relation from "../realation/Relation";
import { Link } from "react-router-dom";

const drawerWidth = 240;

export default function Sidebar(props) {
  const { window: windowProvider } = props;

  const [inputObj, setInputObj] = useState([]);
  const [confirmClear, setConfirmClear] = useState(false);
  const [clearMessage, setClearMessage] = useState('');
  const [storageError, setStorageError] = useState('');
  useEffect(() => {
    const refresh = () => {
      try { setInputObj(readContacts()); setStorageError(''); }
      catch { setStorageError('Unable to read saved users. Existing data was not changed. Check browser storage access or restore a backup.'); }
    };
    const onStorage = event => { if (event.key === STORAGE_KEY || event.key === null) refresh(); };
    refresh();
    window.addEventListener('contacts-updated', refresh);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener('contacts-updated', refresh);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const clear = () => {
    try { clearContacts(); setConfirmClear(false); setClearMessage('Saved users cleared.'); }
    catch { setStorageError('Unable to clear saved users. Your data was not changed.'); }
  };

  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawer = prefix => (
    <div>
      <Toolbar sx={{ backgroundColor: "black" ,justifyContent:"center",}}>
        <Typography variant="h5" color="white" >
          Users
        </Typography>
      </Toolbar>
      <Divider />

      {!inputObj.length && !storageError && <Typography sx={{ p: 2 }}>No users yet. Add a name to get started.</Typography>}
      {inputObj.map((element, index) => (
        <Accordion key={index}>
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls={`${prefix}-user-${index}-content`}
            id={`${prefix}-user-${index}-header`}
          >
            <Typography sx={{ overflowWrap: 'anywhere', minWidth: 0 }}>{index + 1}. {element}</Typography>
          </AccordionSummary>
          <AccordionDetails sx={{padding:1}}>
            <Button component={Link} to="/relation" variant="contained" onClick={() => setMobileOpen(false)}>Add relation</Button>
          </AccordionDetails>

        </Accordion>
      ))}
    </div>
  );

  const container =
    windowProvider !== undefined ? () => windowProvider().document.body : undefined;

  return (
    <Box sx={{ display: "flex", flexBasis: "100%", height: "100%" }}>
      <CssBaseline />
      <AppBar
        position="fixed"
        sx={{
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          mr: { sm: `${drawerWidth}px` },
        }}
      >
        <Toolbar
          sx={{ backgroundColor: "black", justifyContent: "space-between" }}
        >
          <IconButton
            color="inherit"
            aria-label="Open users"
            aria-expanded={mobileOpen}
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: "none" } }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap component="div">
            <Link to="/" style={{ textDecoration: "none", color: "white" }}>
              Relations.
            </Link>
          </Typography>
          <Button color="inherit" onClick={() => { setClearMessage(''); setConfirmClear(true); }}>
            Clear Data
          </Button>
        </Toolbar>
      </AppBar>
      <Dialog open={confirmClear} onClose={() => setConfirmClear(false)} aria-labelledby="clear-title">
        <DialogTitle id="clear-title">Clear saved users?</DialogTitle>
        <DialogContent>
          <DialogContentText>This removes this app's saved names from this browser. It cannot be undone. Other browser data is preserved.</DialogContentText>
          <Toolbar />
        {storageError && <p role="alert">{storageError}</p>}
        </DialogContent>
        <DialogActions>
          <Button autoFocus onClick={() => setConfirmClear(false)}>Cancel</Button>
          <Button color="error" onClick={clear}>Clear saved users</Button>
        </DialogActions>
      </Dialog>
      <Box
        component="main"
        sx={{
          p: { xs: 2, sm: 3 },
          flex: 1,
          minWidth: 0,
        }}
      >
        <Toolbar />
        {storageError && <p role="alert">{storageError}</p>}
        <p role="status">{clearMessage}</p>
        <Routes>
          <Route path="/" element={<Body />} />
          <Route path="/relation" element={<Relation />} />
        </Routes>
      </Box>
      <Box
        component="nav"
        sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
        aria-label="Saved users"
      >
        {/* The implementation can be swapped with js to avoid SEO duplication of links. */}
        <Drawer
          container={container}
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true, // Better open performance on mobile.
          }}
          sx={{
            display: { xs: "block", sm: "none" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
            },
          }}
        >
          {drawer('mobile')}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: "none", sm: "block" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
            },
          }}
          open
          anchor="right"
        >
          {drawer('desktop')}
        </Drawer>
      </Box>
    </Box>
  );
}
