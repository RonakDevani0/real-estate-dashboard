import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";
import { useState } from "react";

export function Dropdown(props) {
    const { label, data } = props;

    const [age, setAge] = useState('');

    const handleChange = (event) => {
        setAge(event.target.value);
    };
    return (
        <>
            <FormControl sx={{ m: 1, minWidth: '11rem' }}>
                {/* <InputLabel id={`${id}-label`}>Age</InputLabel> */}
                <InputLabel>{label}</InputLabel>
                <Select
                    // aria-describedby={`${id}-helper-text`}
                    // labelId={`${id}-label`}
                    // id={id}
                    value={age}
                    label={label}
                    onChange={handleChange}
                >
                    {data.map((val, index) => {
                        return <MenuItem key={index} value={index}>{val}</MenuItem>
                    })}
                </Select>
            </FormControl>
        </>
    );
}