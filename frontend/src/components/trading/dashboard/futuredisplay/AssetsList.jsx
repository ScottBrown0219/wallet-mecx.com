// AssetsList.jsx
import React, { useState } from "react";
import "./AssetsList.css";
import DashboardTable from "./DashboardTable";

const AssetsList = () => {
    const textColor = "white";
    const [searchText, setSearchText] = useState("");
    const [hideSmallBalances, setHideSmallBalances] = useState(false)

    const dashboardTableData = [
        {
            logo: "AdobexdLogo",
            name: "Vision UI Version",
            members: ["avatar1", "avatar2", "avatar3", "avatar4", "avatar5"],
            budget: "$14,000",
            progression: 60,
        },
        {
            logo: "AtlassianLogo",
            name: "Add Progress Track",
            members: ["avatar3", "avatar2"],
            budget: "$3,000",
            progression: 10,
        },
        {
            logo: "SlackLogo",
            name: "Fix Platform Errors",
            members: ["avatar10", "avatar4"],
            budget: "Not set",
            progression: 100,
        },
        {
            logo: "SpotifyLogo",
            name: "Launch our Mobile App",
            members: ["avatar2", "avatar3", "avatar7", "avatar8"],
            budget: "$32,000",
            progression: 100,
        },
        {
            logo: "JiraLogo",
            name: "Add the New Pricing Page",
            members: ["avatar10", "avatar3", "avatar7", "avatar2", "avatar8"],
            budget: "$400",
            progression: 25,
        },
        {
            logo: "InvisionLogo",
            name: "Redesign New Online Shop",
            members: ["avatar9", "avatar3", "avatar2"],
            budget: "$7,600",
            progression: 40,
        },
    ];

    const handleHideSmallBalances = () => {
        setHideSmallBalances(!hideSmallBalances);
    };

    const handleSearchChange = (e) => {
        setSearchText(e.target.value);
    };

    const filteredData = dashboardTableData.filter((row) => {
       const nameMatch = row && row.name ? row.name.toLowerCase().includes(searchText.toLowerCase()) : false;
       const budgetMatch = hideSmallBalances ? (row && typeof row.budget === 'string' && row.budget !== "Not set" &&  parseFloat(row.budget.replace(/[^0-9.-]/g, "")) >= 1000) : true;
       return nameMatch && budgetMatch;
    });

    return (
        <div className="assets-list-container">
            <div className="assets-list-header">
                <div className="assets-list-title">
                    <h2>Assets List</h2>
                    <div className="search-and-filter">
                        <input
                            type="text"
                            placeholder="Search"
                            className="search-input"
                            value={searchText}
                            onChange={handleSearchChange}
                        />
                        <span className={`small-balances ${hideSmallBalances ? 'active' : ''}`} onClick={handleHideSmallBalances}>
                            Hide Small Balances ⓘ
                        </span>
                    </div>
                </div>
            </div>
            <div className="assets-list-content">
                <table variant="simple" color={textColor}>
                    <thead>
                        <tr>
                            <th color="gray.400">Companies</th>
                            <th color="gray.400">Members</th>
                            <th color="gray.400">Budget</th>
                            <th color="gray.400">Completion</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredData.map((row, index) => (
                            <DashboardTable
                                key={index}
                                name={row.name}
                                logo={row.logo}
                                members={row.members}
                                budget={row.budget}
                                progression={row.progression}
                            />
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AssetsList;