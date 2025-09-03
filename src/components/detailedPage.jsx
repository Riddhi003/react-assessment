import React from "react";

const detailedPage = ({ data }) => {
  const headers = Object.keys(data[0]);
  const rows = data.map((item) => Object.values(item));

  return (
    <div>
      <Table className="style">
        <thead>
          <tr>
            {headers.map((header) => (
              <th className="row" key={header}>
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length > 0 ? (
            rows.map((row, index) => (
              <tr key={index} className="row">
                {row.map((cell, index) => (
                  <td className="row" key={index}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4">No results found</td>
            </tr>
          )}
        </tbody>
      </Table>
    </div>
  );
};

export default detailedPage;
