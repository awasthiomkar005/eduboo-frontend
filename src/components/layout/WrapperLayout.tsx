import React, { ReactNode, CSSProperties } from "react";

const Wrapperlayout: React.FC<{ children?: ReactNode }> = ({ children }) => {

    return (
        <div className={"flex-1 flex flex-col lg:flex-row w-full"} >
            {children}
        </div>
    );
};

export default Wrapperlayout;