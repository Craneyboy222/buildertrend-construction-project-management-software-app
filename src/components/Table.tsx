import React from 'react';

interface TableProps {
  headers: string[];
  data: any[];
}

const Table: React.FC<TableProps> = ({ headers, data }) => (
  <div className="overflow-x-auto">
    <table className="min-w-full bg-white">
      <thead>
        <tr>
          {headers.map((header, index) => (
            <th
              key={index}
              className="py-2 px-4 border-b-2 border-gray-300 bg-gray-100 text-left text-sm leading-4 font-semibold text-gray-700 tracking-wider"
            >
              {header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, rowIndex) => (
          <tr key={rowIndex} className="bg-white border-b">
            {headers.map((header, colIndex) => (
              <td key={colIndex} className="py-2 px-4 border-b border-gray-300 text-sm">
                {row[header]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default Table;