import FormControl from '@mui/material/FormControl';
import InputAdornment from '@mui/material/InputAdornment';
import OutlinedInput from '@mui/material/OutlinedInput';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';

export default function Search() {
    return (
        <FormControl
            sx={{ width: { xs: '100%', md: '25ch' } }}
            variant="outlined"
        >
            <OutlinedInput
                size="small"
                id="search"
                placeholder="Search…"
                sx={{
                    color: 'white', // text color
                    '& .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#999', // default border
                    },
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                        borderColor: 'white', // hover border
                    },
                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                        borderColor: 'white', // focused border
                    },
                    '& input::placeholder': {
                        color: '#999', // placeholder color
                        opacity: 0.7,
                    },
                }}
                startAdornment={
                    <InputAdornment position="start" sx={{ color: '#999' }}>
                        <SearchRoundedIcon fontSize="small" />
                    </InputAdornment>
                }
                inputProps={{
                    'aria-label': 'search',
                }}
            />
        </FormControl>
    );
}