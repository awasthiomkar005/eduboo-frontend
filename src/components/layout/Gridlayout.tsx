import React, { ReactNode, CSSProperties } from "react";

const GridLayout: React.FC<{ children?: ReactNode }> = ({ children }) => {

    return (
        <div className="py-6 w-full grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-3 3xl:grid-cols-3 gap-4 justify-items-center">
            {children}
        </div>
    );
};

export default GridLayout;