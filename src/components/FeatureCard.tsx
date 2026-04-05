// components/FeatureCard.tsx
"use client";
import { Card, CardContent, Typography, Button, Box } from "@mui/material";

type Props = {
    title: string;
    description: string;
    buttonText: string;
    icon: React.ReactNode;
};

export default function FeatureCard({ title, description, buttonText, icon }: Props) {
    return (
        <Box sx={{ position: "relative", pt: "38px", height: "100%", width: "100%", mb: 0 }}>
            {/* Icon badge — floats above card */}
            <Box sx={{
                position: "absolute",
                top: 0,
                left: "50%",
                transform: "translateX(-50%)",
                width: 70,
                height: 70,
                borderRadius: "50%",
                backgroundColor: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: 3,
                // zIndex: 2,
                color: "#3a5282"
            }}>
                {icon}
            </Box>

            <Card sx={{
                height: "100%",
                borderRadius: "12px",
                pt: "34px",
                boxShadow: 3,
                display: "flex",
                flexDirection: "column",
            }}>
                <CardContent sx={{ display: "flex", flexDirection: "column", height: "100%" }}>
                    <Typography variant="h5" sx={{ fontSize: '1.5rem', fontWeight: 700, color: "#1a2744", lineHeight: 1.3, mb: 1 }}>
                        {title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ paddingTop: '10px', mb: 2, flex: 1 }}>
                        {description}
                    </Typography>
                    <Button variant="contained" sx={{
                        backgroundColor: "#2d4a7a",
                        color: "#fff",
                        borderRadius: "8px",
                        textTransform: "none",
                        height: 50,
                        paddingTop: '10px',
                        width: "100%",
                        mt: "auto",
                        overflow: "hidden",
                        position: "relative",
                        zIndex: 1,
                        "&::before": {
                            content: '""',
                            position: "absolute",
                            top: 0, left: 0,
                            width: "0%", height: "100%",
                            backgroundColor: "#ffb300",
                            transition: "width 0.35s ease",
                            zIndex: -1,
                        },
                        "&:hover::before": { width: "100%" },
                        "&:hover": { color: "#1a1a00" },
                    }}>
                        {buttonText}
                    </Button>
                </CardContent>
            </Card>
        </Box>
    );
}