import { BorderBottom } from "@mui/icons-material";
import { Card, CardActionArea, CardContent, Typography } from "@mui/material";

export default function Calculation({name}) {
    return (
        <>
            <Card>
                <CardActionArea sx={{borderBottom:'1px solid #D9D9D9'}} >
                    <div className="font-medium p-3">
                        {name}
                    </div>
                </CardActionArea>
                <CardContent sx={{minHeight:'8rem'}}>
                    {/* boday */}
                </CardContent>
            </Card>
        </>
    );
}