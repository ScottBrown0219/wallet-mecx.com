// DashboardTable.jsx
import React from "react";

const DashboardTable = ({ name, logo, members, budget, progression }) => {
  return (
    <tr>
      <td>
        <img src={logo} style={{ width: "20px", marginRight: "10px" }} />
        {name}
      </td>
      <td>
        {members.map((member, index) => (
          <avatar key={index} src={member} size="sm" mr="2" />
        ))}
      </td>
      <td>{budget}</td>
      <td>
        <progress value={progression} size="sm" colorScheme="green" />
      </td>
    </tr>
  );
};

export default DashboardTable;
