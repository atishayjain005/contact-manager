import React, { useRef, useState } from 'react';
import { Box, Typography, TextField, Button } from '@mui/material';
import { addContact } from '../../contactStorage';

export default function Body() {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const input = useRef(null);
  const submit = event => {
    event.preventDefault();
    setMessage('');
    const trimmed = name.trim();
    if (trimmed.length < 3) {
      setError('Enter at least 3 characters.');
      input.current.focus();
      return;
    }
    try {
      addContact(trimmed);
      setName('');
      setError('');
      setMessage(`${trimmed} was added.`);
      input.current.focus();
    } catch {
      setError('Could not save. Check browser storage access and saved data, then try again.');
    }
  };
  return (
    <Box sx={{ textAlign: 'left' }}>
      <Typography variant="h3" component="h1">Add User</Typography>
      <Typography sx={{ mt: 2 }}>Names are saved only in this browser.</Typography>
      <Box component="form" onSubmit={submit} noValidate sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 2, mt: 3 }}>
        <TextField id="username" label="Username" value={name} inputRef={input}
          onChange={event => { setName(event.target.value); setError(''); setMessage(''); }}
          error={Boolean(error)} helperText={error || 'Use at least 3 characters.'}
          variant="outlined" autoComplete="off" sx={{ flex: 1, minWidth: 0 }} />
        <Button type="submit" variant="outlined">Add</Button>
      </Box>
      <p role="status">{message}</p>
    </Box>
  );
}
