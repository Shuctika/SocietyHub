import {
  Card,
  CardContent,
  Grid,
  Typography,
} from "@mui/material";

import type { ComplaintStats } from "../../types/ComplaintStats";

interface ComplaintStatsProps {
  stats: ComplaintStats;
}

export default function ComplaintStats({
  stats,
}: ComplaintStatsProps) {
  const statItems = [
    {
      label: "Total Complaints",
      value: stats.total,
    },
    {
      label: "Pending",
      value: stats.pending,
    },
    {
      label: "In Progress",
      value: stats.inProgress,
    },
    {
      label: "Resolved",
      value: stats.resolved,
    },
  ];

  return (
    <Grid container spacing={2}>
      {statItems.map((stat) => (
        <Grid
          key={stat.label}
          size={{
            xs: 12,
            sm: 6,
            md: 3,
          }}
        >
          <Card
            sx={{
              borderRadius: 3,
            }}
          >
            <CardContent>
              <Typography
                variant="body2"
                color="text.secondary"
              >
                {stat.label}
              </Typography>

              <Typography
                variant="h4"
                sx={{fontWeight:700,mt: 1}}
              >
                {stat.value}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}