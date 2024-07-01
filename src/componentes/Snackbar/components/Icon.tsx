import React from "react";
import { CheckCircleOutlineOutlined, ErrorOutlineOutlined } from "@mui/icons-material";

const Icon = ({ severity }: { severity: string }) => {
    return <>
        {
            severity === 'success' ?
            <CheckCircleOutlineOutlined
                fontSize="small"
                color="success"
                data-testid="CheckCircleOutlineOutlinedIcon"
            />
            :
            <ErrorOutlineOutlined
                fontSize="small"
                color="error"
                data-testid="ErrorOutlineOutlinedIcon"
            />
        }
    </>;
}

export default Icon
