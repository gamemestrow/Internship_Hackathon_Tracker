import React, { useState } from 'react'
import { Box, InputLabel, MenuItem, FormControl, Select } from '@mui/material';

const SelectOtp = ({index, item}) => {
    const [value, setValue] = useState('');

  const handleChange = (event) => {
    setValue(event.target.value);
  };
  return (
    <Box sx={{ minWidth: 120 }} key={index}>
        <FormControl fullWidth size="small">
          <InputLabel 
            id="filter-select-label" 
            sx={{ color: 'white', '&.Mui-focused': { color: 'white' } }}
          >
            {item.Name}
          </InputLabel>
          <Select
            labelId="filter-select-label"
            id="filter-select"
            value={value}
            label="Filter"
            onChange={handleChange}
            sx={{
                height: 30,
              color: 'white', // Changes the selected text color
              '.MuiOutlinedInput-notchedOutline': {
                borderColor: 'rgba(255, 255, 255, 0.5)', // Border color
              },
              '&:hover .MuiOutlinedInput-notchedOutline': {
                borderColor: 'white', // Border color on hover
              },
              '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                borderColor: 'white', // Border color when focused
              },
              '.MuiSvgIcon-root': {
                color: 'white', // Changes the dropdown arrow color
              },
            }}
          >
            {item.Options.map((option, idx) => (
                <MenuItem key={idx} value={option}>{option}</MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>
  )
}

export default SelectOtp