import {
  Box,
  Card,
  CardContent,
  Typography,
} from "@mui/material";

import type { ComplaintStats } from "../../types/ComplaintStats";

interface ComplaintStatusChartProps {
  stats: ComplaintStats;
}

export default function ComplaintStatusChart({
  stats,
}: ComplaintStatusChartProps) {
  const total =
    stats.pending +
    stats.assigned +
    stats.inProgress +
    stats.resolved;

  const pendingPercentage =
    total > 0
      ? (stats.pending / total) * 100
      : 0;

  const assignedPercentage =
    total > 0
      ? (stats.assigned / total) * 100
      : 0;

  const inProgressPercentage =
    total > 0
      ? (stats.inProgress / total) * 100
      : 0;

  const pendingEnd =
    pendingPercentage;

  const assignedEnd =
    pendingEnd + assignedPercentage;

  const inProgressEnd =
    assignedEnd + inProgressPercentage;

  const chartBackground = `
    conic-gradient(
      #f59e0b 0% ${pendingEnd}%,
      #3b82f6 ${pendingEnd}% ${assignedEnd}%,
      #8b5cf6 ${assignedEnd}% ${inProgressEnd}%,
      #22c55e ${inProgressEnd}% 100%
    )
  `;

  const statusItems = [
    {
      label: "Pending",
      value: stats.pending,
      color: "#f59e0b",
    },
    {
      label: "Assigned",
      value: stats.assigned,
      color: "#3b82f6",
    },
    {
      label: "In Progress",
      value: stats.inProgress,
      color: "#8b5cf6",
    },
    {
      label: "Resolved",
      value: stats.resolved,
      color: "#22c55e",
    },
  ];

  return (
    <Card
      sx={{
        borderRadius: 3,
        height: "100%",
      }}
    >
      <CardContent>
        <Typography
          variant="h6"
          sx={{fontWeight:600}}
        >
          Complaint Status
        </Typography>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 4,
            mt: 3,
            flexWrap: "wrap",
          }}
        >
          {/* Donut */}

          <Box
            sx={{
              width: 160,
              height: 160,
              borderRadius: "50%",
              background: total
                ? chartBackground
                : "#e5e7eb",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Box
              sx={{
                width: 100,
                height: 100,
                borderRadius: "50%",
                backgroundColor: "background.paper",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Typography
                variant="h5"
                sx={{fontWeight:700}}
              >
                {total}
              </Typography>

              <Typography
                variant="caption"
                color="text.secondary"
              >
                Total
              </Typography>
            </Box>
          </Box>

          {/* Legend */}

          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 1.5,
            }}
          >
            {statusItems.map((item) => (
              <Box
                key={item.label}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                }}
              >
                <Box
                  sx={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    backgroundColor: item.color,
                  }}
                />

                <Typography
                  variant="body2"
                >
                  {item.label}
                </Typography>

                <Typography
                  variant="body2"
                  sx={{fontWeight:700}}
                >
                  {item.value}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}