import React from "react";

function useInputs() {
    const [inputName, setInput] = React.useState('');

    function onInputChangeHandler(event) {
        setInput(event.target.value);
    }

    return [inputName, onInputChangeHandler];
}

export default useInputs;