// import React from "react";

// function useThemes() {
//     const [theme, setTheme] = React.useState('dark');
//     const root = document.getElementById('root');

//     function onChangeTheme() {
//         setTheme((prevTheme) => {
//             return prevTheme === 'dark' ? 'light' : 'dark';
//         });
//         root.setAttribute('data-theme', theme);
//         localStorage.setItem('theme', theme);
//     }

//     return [theme, onChangeTheme];
// }

// export default useThemes;