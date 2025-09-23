"use client";
import * as React from "react";
import { Platform, Dimensions } from "react-native";
import styled from "styled-components/native";
import { useSpring, animated } from "@react-spring/native";

export interface ButtonProps {
  text: string;
  onClick?: (event: unknown) => void;
}

interface StyledPressableProps {
  isHovered?: boolean;
  isFocused?: boolean;
  screenWidth: number;
}

// Hook to get screen width (no state for performance)
const useScreenWidth = () => {
  return Dimensions.get("window").width;
};

const StyledPressable = styled.Pressable<StyledPressableProps>`
  max-width: ${({ screenWidth }) => {
    if (screenWidth <= 480) return "120px";
    if (screenWidth <= 768) return "150px";
    return "200px";
  }};
  text-align: center;
  border-radius: 10px;
  padding: ${({ screenWidth }) => {
    if (screenWidth <= 480) return "10px 15px";
    if (screenWidth <= 768) return "12px 20px";
    return "14px 30px";
  }};
  font-size: ${({ screenWidth }) => {
    if (screenWidth <= 480) return "13px";
    if (screenWidth <= 768) return "14px";
    return "15px";
  }};
  outline-style: solid;
  outline-width: 2px;
`;

const StyledText = styled.Text`
  color: black;
`;

const AnimatedStyledPressable = animated(StyledPressable);

export function Button({ text, onClick }: ButtonProps) {
  const screenWidth = useScreenWidth();
  console.log({ screenWidth });
  const [springProps, api] = useSpring(() => ({
    scale: 1,
    outlineColor: "#f64b3b00",
    backgroundColor: "#edb42fff",
    config: { tension: 300, friction: 10 },
  }));

  const handlePressIn = React.useCallback(() => {
    api.start({ scale: 0.95 });
  }, [api]);

  const handlePressOut = React.useCallback(() => {
    api.start({ scale: 1 });
  }, [api]);

  const handleMouseOver = React.useCallback(() => {
    api.start({ backgroundColor: "#25eb49ff" });
  }, [api]);

  const handleMouseOut = React.useCallback(() => {
    api.start({ backgroundColor: "#edb42fff" });
  }, [api]);

  const handleFocus = React.useCallback(() => {
    api.start({ backgroundColor: "#af1dd8ff", outlineColor: "#f64b3bff" });
  }, [api]);

  const handleBlur = React.useCallback(() => {
    api.start({ backgroundColor: "#edb42fff", outlineColor: "#f64b3b00" });
  }, [api]);

  return (
    <AnimatedStyledPressable
      screenWidth={screenWidth}
      onPress={onClick}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={{
        transform: [{ scale: springProps.scale }],
        backgroundColor: springProps.backgroundColor,
        outlineColor: springProps.outlineColor,
      }}
      {...(Platform.OS === "web"
        ? {
            onMouseOver: handleMouseOver,
            onMouseOut: handleMouseOut,
            onFocus: handleFocus,
            onBlur: handleBlur,
            tabIndex: 0,
          }
        : {})}
    >
      <StyledText>{text}</StyledText>
    </AnimatedStyledPressable>
  );
}
