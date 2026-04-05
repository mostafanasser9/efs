"use client";

import React from 'react';
import { LineChart, Line, ResponsiveContainer, YAxis } from 'recharts';

interface SparklineProps {
  data?: number[];
  color?: string;
  height?: number;
}

export function Sparkline({ 
  data = [40, 35, 55, 45, 60, 50, 75, 70, 85], 
  color = "#fbbf24", // Default gold-ish
  height = 40 
}: SparklineProps) {
  const chartData = data.map((value, index) => ({ value, index }));

  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer width="100%" height={height}>
        <LineChart data={chartData}>
          <YAxis hide domain={['dataMin - 10', 'dataMax + 10']} />
          <Line
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={1.5}
            dot={false}
            isAnimationActive={true}
            animationDuration={1500}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
