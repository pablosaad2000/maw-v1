import { Link as RouterLink, NavLink as RouterNavLink, useInRouterContext } from "react-router-dom";
import React from "react";

export const SafeLink: React.FC<React.ComponentProps<typeof RouterLink>> = (props) => {
  const inRouter = useInRouterContext();
  if (!inRouter) return <a href={typeof props.to === 'string' ? props.to : '#'} {...(props as any)}>{props.children}</a>;
  return <RouterLink {...props} />;
};

export const SafeNavLink: React.FC<React.ComponentProps<typeof RouterNavLink>> = (props) => {
  const inRouter = useInRouterContext();
  if (!inRouter) return <a href={typeof props.to === 'string' ? props.to : '#'} {...(props as any)}>{props.children}</a>;
  return <RouterNavLink {...props} />;
};
