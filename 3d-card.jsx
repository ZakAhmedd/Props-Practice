import React from "react";

export function CardContainer({ children, className }) {
  return (
    <div className={`[perspective:1000px] ${className || ""}`}>
      {children}
    </div>
  );
}

export function CardBody({ children, className }) {
  return (
    <div
      className={`relative transition-transform duration-300 group/card [transform-style:preserve-3d] hover:[transform:rotateX(8deg)_rotateY(8deg)] ${className || ""}`}
    >
      {children}
    </div>
  );
}

export function CardItem({ children, translateZ = 0, as: Tag = "div", className, ...props }) {
  return (
    <Tag
      {...props}
      style={{ transform: `translateZ(${translateZ}px)` }}
      className={`${className || ""}`}
    >
      {children}
    </Tag>
  );
}
