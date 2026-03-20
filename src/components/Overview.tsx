import { Button, Container, Stack, Box, Typography, Grid } from "@mui/material";
import { useTheme } from '@mui/material/styles';
import { statCardData } from "./statCardData";
import type { Trend } from "./statCardData";
import { SparkLineChart } from '@mui/x-charts/SparkLineChart';
import { areaElementClasses } from '@mui/x-charts/LineChart';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import InsightsIcon from '@mui/icons-material/Insights';
import SessionsChart from "./Sessions";
import PageViewsBarChart from "./PageViews";
import CustomizedDataGrid from "./CustomizedDataGrid";
import CustomizedTreeView from "./CustomizedTreeView";
import ChartUserByCountry from "./ChartUserByCountry";

const trendStyles: Record<Trend, { bg: string; border: string; label: string }> = {
    up: { bg: "green", border: "1px solid lightgreen", label: "+25%" },
    down: { bg: "red", border: "1px solid salmon", label: "-10%" },
    neutral: { bg: "grey", border: "1px solid lightgrey", label: "+5%" },
};

function AreaGradient({ color, id }: { color: string; id: string }) {
    return (
        <defs>
            <linearGradient id={id} x1="50%" y1="0%" x2="50%" y2="100%">
                <stop offset="0%" stopColor={color} stopOpacity={0.3} />
                <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
        </defs>
    );
}

// Generate dummy x-axis labels (replace with your real labels)
const daysInWeek = Array.from({ length: 30 }, (_, i) => `Apr ${i + 1}`);

const Overview = () => {
    const theme = useTheme();

    // Trend colors based on theme
    const trendColors: Record<Trend, string> = {
        up: theme.palette.mode === "light" ? theme.palette.success.main : theme.palette.success.dark,
        down: theme.palette.mode === "light" ? theme.palette.error.main : theme.palette.error.dark,
        neutral: theme.palette.mode === "light" ? theme.palette.grey[400] : theme.palette.grey[700],
    };

    return (
        <Box
            height="auto"
            width="100%"
            bgcolor="#0c1017"
            display="flex"
            alignItems="center"
        >
            <Container maxWidth="xl">
                <Stack alignItems="flex-start" gap={1}>
                    <Typography display="flex" variant="h5" sx={{ color: 'white' }} pt={2} fontFamily="Poppins">
                        Overview
                    </Typography>

                    <Box display="grid" gridTemplateColumns="repeat(4, 1fr)" gap={2} py={2}>
                        {statCardData.map((item) => {
                            const style = trendStyles[item.trend];
                            const chartColor = trendColors[item.trend];

                            return (
                                <Stack
                                    key={item.title}
                                    alignItems="flex-start"
                                    gap={1}
                                    width="100%"
                                    border="1px solid grey"
                                    borderRadius={1}
                                    p={2}
                                >
                                    <Typography variant="h6" color="white" py={1} fontFamily="Poppins">
                                        {item.title}
                                    </Typography>

                                    <Box display="flex" alignItems="center" justifyContent="space-between" width="100%">
                                        <Typography fontSize="28px" color="white" fontFamily="Poppins">
                                            {item.value}
                                        </Typography>
                                        <Typography
                                            fontSize="13px"
                                            color="white"
                                            bgcolor={style.bg}
                                            border={style.border}
                                            px="6px"
                                            py="2px"
                                            borderRadius="18px"
                                            fontFamily="Poppins"
                                        >
                                            {style.label}
                                        </Typography>
                                    </Box>

                                    <Typography fontSize="13px" color="grey" fontFamily="Poppins">
                                        {item.interval}
                                    </Typography>

                                    <Box sx={{ width: '100%', height: 50 }}>
                                        <SparkLineChart
                                            color={chartColor}
                                            data={item.data}
                                            area
                                            showHighlight
                                            showTooltip
                                            xAxis={{
                                                scaleType: "band",
                                                data: daysInWeek,
                                            }}
                                            sx={{
                                                [`& .${areaElementClasses.root}`]: {
                                                    fill: `url(#area-gradient-${item.title.replace(/\s/g, "-")})`,
                                                },
                                            }}
                                        >
                                            <AreaGradient color={chartColor} id={`area-gradient-${item.title.replace(/\s/g, "-")}`} />
                                        </SparkLineChart>
                                    </Box>
                                </Stack>
                            );
                        })}

                        {/* Extra card */}
                        <Stack
                            alignItems="flex-start"
                            gap={1}
                            width="100%"
                            border="1px solid grey"
                            borderRadius={1}
                            bgcolor={"#1d1d1d"}
                            p={2}
                        >

                            <InsightsIcon sx={{ color: 'white' }} />

                            <Typography fontSize="18px" color="white" fontFamily="Poppins">
                                Explore Your Data
                            </Typography>

                            <Typography fontSize="15px" color="#a9a9a9" pb={1} fontFamily="Poppins">
                                Uncover performance and visitor insights with our data wizardry.
                            </Typography>

                            <Button sx={{ borderRadius: 'xl', bgcolor: '#2da6f1', color: 'white' }}>
                                Get Insights <KeyboardArrowRightIcon />
                            </Button>
                        </Stack>
                    </Box>
                </Stack>

                <Box display="grid" gridTemplateColumns="repeat(2, 1fr)" gap={2} py={2}>
                    <SessionsChart />
                    <PageViewsBarChart />
                </Box>

                <Typography component="h2" display="flex" variant="h5" sx={{ color: 'white', mb: 2 }} pt={2} fontFamily="Poppins">
                    Details
                </Typography>

                <Grid container spacing={2} columns={12} pb={2}>

                    <Grid size={{ xs: 12, lg: 9, xl: 9 }}>
                        <CustomizedDataGrid />
                    </Grid>

                    <Grid size={{ xs: 12, lg: 3, xl: 3 }}>
                        <Stack gap={2} direction={{ xs: 'column', sm: 'row', lg: 'column', xl: 'column' }}>
                            <CustomizedTreeView />
                            <ChartUserByCountry />
                        </Stack>
                    </Grid>

                </Grid>

            </Container>
        </Box>


    );
};

export default Overview;