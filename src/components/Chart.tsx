import React from 'react';
import { Line } from 'react-chartjs-2';
import { ChartData, ChartOptions } from 'chart.js';

interface ChartProps {
  data: ChartData<'line'>;
  options?: ChartOptions<'line'>;
  className?: string;
}

const Chart: React.FC<ChartProps> = ({ data, options, className }) => {
  return (
    <div className={className} aria-label="Line chart">
      <Line data={data} options={options} />
    </div>
  );
};

export default Chart;
