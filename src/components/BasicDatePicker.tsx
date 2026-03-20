import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { TextField } from '@mui/material';

export default function BasicDatePicker() {
    return (
        <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DemoContainer components={['DatePicker']}>
                <DatePicker
                    label="Date"
                    slotProps={{
                        textField: {
                            sx: {
                                input: { color: 'white' }, // input text
                                '& .MuiFormControl-root .MuiOutlinedInput-notchedOutline': {
                                    borderColor: 'white', // default border
                                },
                                '&:hover .MuiOutlinedInput-notchedOutline': {
                                    borderColor: 'white', // hover border
                                },
                                '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                    borderColor: 'white', // focused border
                                },
                                '& .MuiInputLabel-root': {
                                    color: 'white', // label color
                                },
                                '& .MuiInputLabel-root.Mui-focused': {
                                    color: 'white', // label color when focused
                                },
                                '& input::placeholder': {
                                    color: 'white',
                                    opacity: 0.7,
                                },
                            },
                        } as any, // needed for TypeScript
                    }}
                />
            </DemoContainer>
        </LocalizationProvider>
    );
}