import React, { useState } from "react";
import { addContact } from "../../contactStorage";
import { Box, Typography, TextField, Button } from "@mui/material";

export default function Body() {

    const [error, setError] = useState('');
    const handleOnAdd = () => {
      const input = document.getElementById('input');
      if (input.value.trim().length < 3) { setError('Enter at least 3 characters.'); return; }
      try { addContact(input.value.trim()); input.value = ''; setError(''); }
      catch { setError('Could not save. Check browser storage access and saved data, then try again.'); }
    };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "left",
        height:"100%"
      }}
    >
      <Box
      sx={{textAlign:"left",ml:{sm : 5}}}
      >
        <Typography variant="h1" sx={{}}>Add User</Typography>
        <Box  sx={{
        display: "flex",
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "left",
        width:"fit-content",
        mt:{sm:4}
      }}>
          <TextField
            error={Boolean(error)}
            helperText={error}
            id="input"
            label="Username"
            type="search"
            variant="standard"
            sx={{width:{sm:500},mr:{sm:2}}}
          />
          <Button variant="outlined" onClick={handleOnAdd} >Add</Button>
        </Box>
      </Box>
    </Box>
  );
}
