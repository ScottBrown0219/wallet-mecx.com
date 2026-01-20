import React from "react";
import { Card, CardContent, ListItemSecondaryAction, Typography } from "@mui/material";
import PieChartOutlinedIcon from "@mui/icons-material/PieChartOutlined";
import "./portfolio.css";

const Portfolio = ({ showAsterisks, handleSectionClick  }) => {


    return (
        <div className="portfolio">
            <Typography variant="h5">Portfolio <a className="portfolio-total"><PieChartOutlinedIcon className="total" fontSize="medium" /></a></Typography>
            <div className="portfolio-item">
                <div className="portfolio-content">
                    <div className="portfolio-sort" onClick= { () => handleSectionClick("spot")}>
                        <Typography  variant="h6">
                            <span className="sidebar-item-icon">
                                <svg
                                    className="sc-eqUAAy cMqsAc mx-icon"
                                    focusable="false"
                                    width="1em"
                                    height="1em"
                                    fill="currentColor"
                                    aria-hidden="true"
                                    viewBox="0 0 24 24"
                                    data-icon="SpotOutlined"
                                >
                                    <path
                                        fillRule="evenodd"
                                        clipRule="evenodd"
                                        d="M7.94589 12.4714C7.68554 12.2111 7.68554 11.7889 7.94589 11.5286L11.5286 7.94592C11.7889 7.68557 12.211 7.68557 12.4714 7.94592L16.054 11.5286C16.3144 11.7889 16.3144 12.2111 16.0541 12.4714L12.4714 16.0541C12.211 16.3144 11.7889 16.3144 11.5286 16.0541L7.94589 12.4714ZM12 14.4513L9.54867 12L12 9.5487L14.4513 12L12 14.4513Z"
                                    ></path>
                                    <path
                                        fillRule="evenodd"
                                        clipRule="evenodd"
                                        d="M21.6 12C21.6 17.302 17.302 21.6 12 21.6C6.69809 21.6 2.40002 17.302 2.40002 12C2.40002 6.69809 6.69809 2.40002 12 2.40002C17.302 2.40002 21.6 6.69809 21.6 12ZM20.1334 12C20.1334 16.4919 16.4919 20.1334 12 20.1334C7.50811 20.1334 3.86669 16.4919 3.86669 12C3.86669 7.50811 7.50811 3.86669 12 3.86669C16.4919 3.86669 20.1334 7.50811 20.1334 12Z"
                                    ></path>
                                </svg>
                            </span>Spot</Typography>
                        <Typography>{showAsterisks ? "*" : "0"} BTC &gt;</Typography>
                    </div>
                    <div className="portfolio-future" onClick={()=> handleSectionClick("futures")}>
                        <Typography  variant="h6">
                            <span className="sidebar-item-icon">
                                <svg
                                    className="sc-eqUAAy cMqsAc mx-icon"
                                    focusable="false"
                                    width="1em"
                                    height="1em"
                                    fill="currentColor"
                                    aria-hidden="true"
                                    viewBox="0 0 24 24"
                                    data-icon="FuturesFilled"
                                >
                                    <path d="M12 12.2665C13.0309 12.2665 13.8666 11.4308 13.8666 10.3999C13.8666 9.36894 13.0309 8.5332 12 8.5332C10.969 8.5332 10.1333 9.36893 10.1333 10.3999C10.1333 11.4308 10.969 12.2665 12 12.2665Z"></path>
                                    <path
                                        fillRule="evenodd"
                                        clipRule="evenodd"
                                        d="M4.08264 4.51272C4.08264 3.41953 4.96885 2.53333 6.06204 2.53333H14.6739C14.863 2.53333 15.0445 2.60848 15.1782 2.74224L19.7089 7.27289C19.8426 7.40666 19.9178 7.58809 19.9178 7.77727V19.4873C19.9178 20.5805 19.0316 21.4667 17.9384 21.4667H6.06204C4.96885 21.4667 4.08264 20.5805 4.08264 19.4873V4.51272ZM12 13.7332C13.8409 13.7332 15.3333 12.2408 15.3333 10.3999C15.3333 8.55891 13.8409 7.06653 12 7.06653C10.159 7.06653 8.66663 8.55891 8.66663 10.3999C8.66663 12.2408 10.159 13.7332 12 13.7332ZM8.2666 17.4H15.7333V15.9333H8.2666V17.4Z"
                                    ></path>
                                </svg>
                            </span>Future</Typography>
                        <Typography>{showAsterisks ? "*" : "0"} BTC &gt;</Typography>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Portfolio;
