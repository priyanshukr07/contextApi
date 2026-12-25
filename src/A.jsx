import React from "react";
import B from "./B";
import C from "./C";
import Sample from "./Sample";
import MessageContext from "./context/MessageContext";

const A = () => {
  const message = "Hello from Raja Indravarma";
  return (
    <>
      <MessageContext.Provider value={message}>
        <B/>
      </MessageContext.Provider>
      <Sample/>
    </>
  );
};

export default A;
