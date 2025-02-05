// import React from 'react';
// import './Sidebar.css';
// import { NavLink, useLocation } from 'react-router-dom';

// const Sidebar = ({ onSelect }) => {
//   const location = useLocation();

//   const items = [
//     {
//       id: 'overview',
//       label: 'Overview',
//       icon: (
//         <svg
//           className="sc-eqUAAy cMqsAc mx-icon"
//           focusable="false"
//           width="1em"
//           height="1em"
//           fill="currentColor"
//           aria-hidden="true"
//           viewBox="0 0 24 24"
//           data-icon="WalletOutlined"
//         >
//           <path d="M16.725 15.1823C17.5765 15.1823 18.2667 14.4921 18.2667 13.6407C18.2667 12.7892 17.5765 12.099 16.725 12.099C15.8736 12.099 15.1833 12.7892 15.1833 13.6407C15.1833 14.4921 15.8736 15.1823 16.725 15.1823Z"></path>
//           <path
//             fillRule="evenodd"
//             clipRule="evenodd"
//             d="M4.99998 4.59948C4.74225 4.59948 4.53332 4.80841 4.53332 5.06615V6.17626C4.66218 6.14812 4.79602 6.1333 4.93332 6.1333H19.0666C20.0976 6.1333 20.9333 6.96904 20.9333 7.99997V19.0666C20.9333 20.0976 20.0976 20.9333 19.0667 20.9333H4.93332C3.90239 20.9333 3.06665 20.0976 3.06665 19.0666V5.06615C3.06665 3.9984 3.93223 3.13281 4.99998 3.13281H19.7333V4.59948H4.99998ZM4.53332 7.99997C4.53332 7.77905 4.7124 7.59997 4.93332 7.59997H19.0666C19.2876 7.59997 19.4667 7.77906 19.4667 7.99997V19.0666C19.4667 19.2875 19.2876 19.4666 19.0667 19.4666H4.93332C4.7124 19.4666 4.53332 19.2875 4.53332 19.0666V7.99997Z"
//           ></path>
//         </svg>
//       ),
//     },
//     {
//       id: 'futures',
//       label: 'Futures',
//       icon: (
//         <svg
//           className="sc-eqUAAy cMqsAc mx-icon"
//           focusable="false"
//           width="1em"
//           height="1em"
//           fill="currentColor"
//           aria-hidden="true"
//           viewBox="0 0 24 24"
//           data-icon="FuturesFilled"
//         >
//           <path d="M12 12.2665C13.0309 12.2665 13.8666 11.4308 13.8666 10.3999C13.8666 9.36894 13.0309 8.5332 12 8.5332C10.969 8.5332 10.1333 9.36893 10.1333 10.3999C10.1333 11.4308 10.969 12.2665 12 12.2665Z"></path>
//           <path
//             fillRule="evenodd"
//             clipRule="evenodd"
//             d="M4.08264 4.51272C4.08264 3.41953 4.96885 2.53333 6.06204 2.53333H14.6739C14.863 2.53333 15.0445 2.60848 15.1782 2.74224L19.7089 7.27289C19.8426 7.40666 19.9178 7.58809 19.9178 7.77727V19.4873C19.9178 20.5805 19.0316 21.4667 17.9384 21.4667H6.06204C4.96885 21.4667 4.08264 20.5805 4.08264 19.4873V4.51272ZM12 13.7332C13.8409 13.7332 15.3333 12.2408 15.3333 10.3999C15.3333 8.55891 13.8409 7.06653 12 7.06653C10.159 7.06653 8.66663 8.55891 8.66663 10.3999C8.66663 12.2408 10.159 13.7332 12 13.7332ZM8.2666 17.4H15.7333V15.9333H8.2666V17.4Z"
//           ></path>
//         </svg>
//       ),
//     },
//     {
//       id: 'spot',
//       label: 'Spot',
//       icon: (
//         <svg
//           className="sc-eqUAAy cMqsAc mx-icon"
//           focusable="false"
//           width="1em"
//           height="1em"
//           fill="currentColor"
//           aria-hidden="true"
//           viewBox="0 0 24 24"
//           data-icon="SpotOutlined"
//         >
//           <path
//             fillRule="evenodd"
//             clipRule="evenodd"
//             d="M7.94589 12.4714C7.68554 12.2111 7.68554 11.7889 7.94589 11.5286L11.5286 7.94592C11.7889 7.68557 12.211 7.68557 12.4714 7.94592L16.054 11.5286C16.3144 11.7889 16.3144 12.2111 16.0541 12.4714L12.4714 16.0541C12.211 16.3144 11.7889 16.3144 11.5286 16.0541L7.94589 12.4714ZM12 14.4513L9.54867 12L12 9.5487L14.4513 12L12 14.4513Z"
//           ></path>
//           <path
//             fillRule="evenodd"
//             clipRule="evenodd"
//             d="M21.6 12C21.6 17.302 17.302 21.6 12 21.6C6.69809 21.6 2.40002 17.302 2.40002 12C2.40002 6.69809 6.69809 2.40002 12 2.40002C17.302 2.40002 21.6 6.69809 21.6 12ZM20.1334 12C20.1334 16.4919 16.4919 20.1334 12 20.1334C7.50811 20.1334 3.86669 16.4919 3.86669 12C3.86669 7.50811 7.50811 3.86669 12 3.86669C16.4919 3.86669 20.1334 7.50811 20.1334 12Z"
//           ></path>
//         </svg>
//       ),
//     },
//   ];

//   return (
//     <aside className="sidebar">
//       {items.map((item) => (
//         <NavLink
//           key={item.id}
//           to={item.path}
//           className={({ isActive }) =>
//             `sidebar-item ${isActive ? 'active' : ''}`
//           }
//           onClick={() => onSelect(item.id)}
//         >
//           <span className="sidebar-item-icon">{item.icon}</span>
//           <span className="sidebar-item-label">{item.label}</span>
//         </NavLink>
//       ))}
//     </aside>
//   );
// };

// export default Sidebar;

// Sidebar.jsx
import React from 'react';
import './Sidebar.css';
import { NavLink, useLocation } from 'react-router-dom';

const Sidebar = ({ onSelect }) => {
  const location = useLocation();

  const items = [
    {
      id: 'overview',
      label: 'Overview',
      icon: (
        <svg
          className="sc-eqUAAy cMqsAc mx-icon"
          focusable="false"
          width="1em"
          height="1em"
          fill="currentColor"
          aria-hidden="true"
          viewBox="0 0 24 24"
          data-icon="WalletOutlined"
        >
          <path d="M16.725 15.1823C17.5765 15.1823 18.2667 14.4921 18.2667 13.6407C18.2667 12.7892 17.5765 12.099 16.725 12.099C15.8736 12.099 15.1833 12.7892 15.1833 13.6407C15.1833 14.4921 15.8736 15.1823 16.725 15.1823Z"></path>
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M4.99998 4.59948C4.74225 4.59948 4.53332 4.80841 4.53332 5.06615V6.17626C4.66218 6.14812 4.79602 6.1333 4.93332 6.1333H19.0666C20.0976 6.1333 20.9333 6.96904 20.9333 7.99997V19.0666C20.9333 20.0976 20.0976 20.9333 19.0667 20.9333H4.93332C3.90239 20.9333 3.06665 20.0976 3.06665 19.0666V5.06615C3.06665 3.9984 3.93223 3.13281 4.99998 3.13281H19.7333V4.59948H4.99998ZM4.53332 7.99997C4.53332 7.77905 4.7124 7.59997 4.93332 7.59997H19.0666C19.2876 7.59997 19.4667 7.77906 19.4667 7.99997V19.0666C19.4667 19.2875 19.2876 19.4666 19.0667 19.4666H4.93332C4.7124 19.4666 4.53332 19.2875 4.53332 19.0666V7.99997Z"
          ></path>
        </svg>
      ),
    },
    {
      id: 'futures',
      label: 'Futures',
      icon: (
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
      ),
        rates : 'Maker 0% / Taker 0.02%',
    },
    {
      id: 'spot',
      label: 'Spot',
      icon: (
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
      ),
        rates : 'Maker 0% / Taker 0.05%',
    },
  ];

  return (
    <aside className="sidebar">
      {items.map((item) => (
        <NavLink
          key={item.id}
          to={item.path}
          className={({ isActive }) =>
            `sidebar-item ${isActive ? 'active' : ''}`
          }
          onClick={() => onSelect(item.id)}
        >
          <span className="sidebar-item-icon">{item.icon}</span>
          <div className="sidebar-item-text">
              <span className="sidebar-item-label">{item.label}</span>
            {item.rates && <span className="sidebar-item-rates">{item.rates}</span>}
          </div>
        </NavLink>
      ))}
    </aside>
  );
};

export default Sidebar;