import React, { useState } from "react";
import Table from "react-bootstrap/Table";
import "./TableComponent.css";

const TableComponent = ({ data }) => {
  const headers = Object.keys(data[0]);
  const rows = data.map((item) => Object.values(item));

  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("Industry");
  const [filterIndustry, setFilterIndustry] = useState("");
  const [sortOrder, setSortOrder] = useState("asc"); // Default

  const handleSort = (key) => {
    if (sortBy === key) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(key);
      setSortOrder("asc");
    }
  };

  const sortedData = [...data].sort((a, b) => {
    const aValue = a[sortBy];
    const bValue = b[sortBy];
    if (sortOrder === "asc") {
      return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
    } else {
      return bValue < aValue ? -1 : bValue > aValue ? 1 : 0;
    }
  });

  const filteredData = sortedData.filter(
    (item) =>
      item.Industry.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.Description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  console.log(filteredData);

  const fheaders = Object.keys(filteredData[0]);
  const frows = filteredData.map((item) => Object.values(item)) || [];

  console.log(frows);


  function handlePage(p){
    
  }


  return (
    <div>
      <input
        id="input"
        type="text"
        placeholder="Search by industry name or description keywords"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        // className="mb-4 p-4 border border-gray-300 rounded"
      />

      <Table className="style">
        <thead>
          <tr>
            {fheaders.map((header) => (
              <th
                className="row"
                key={header}
                onClick={() => handleSort(header)}
              >
                {header}{" "}
                {sortBy === header && (sortOrder === "asc" ? "↑" : "↓")}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
        {frows
            .filter(
              (item) =>
                filterIndustry === "" || item.Industry === filterIndustry
            )
            .map((row, index) => (
              <tr key={row.Industry} className="row">
                {row.map((cell, index) => (
                  <td className="row" key={index} onClick={()=> handlePage(cell)}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
        </tbody>

      </Table>
    </div>
  );
};

export default TableComponent;
