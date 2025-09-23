import * as React from "react";
import {
  GestureResponderEvent,
  Text,
  Pressable,
  Platform,
  Dimensions,
} from "react-native";
import styled from "styled-components/native";
import { useSpring, animated } from "@react-spring/native";

export interface ButtonProps {
  text: string;
  onClick?: (event: GestureResponderEvent) => void;
}

interface StyledPressableProps {
  isHovered?: boolean;
  isFocused?: boolean;
  screenWidth: number;
}

// Hook to get screen width and listen for changes
const useScreenWidth = () => {
  const [screenWidth, setScreenWidth] = React.useState(
    Dimensions.get("window").width
  );

  React.useEffect(() => {
    const subscription = Dimensions.addEventListener("change", ({ window }) => {
      setScreenWidth(window.width);
    });

    return () => subscription?.remove();
  }, []);

  return screenWidth;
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
  background-color: ${({ isHovered, isFocused }) => {
    if (isFocused) return "#af1dd8ff";
    if (isHovered) return "#25eb49ff";
    return "#edb42fff";
  }};
  outline: ${({ isFocused }) => (isFocused ? "2px solid #f64b3bff" : "none")};
  outline-offset: ${({ isFocused }) => (isFocused ? "2px" : "0")};
`;

const StyledText = styled.Text`
  color: white;
`;

export function Button({ text, onClick }: ButtonProps) {
  const [pressed, setPressed] = React.useState(false);
  const [hovered, setHovered] = React.useState(false);
  const [focused, setFocused] = React.useState(false);
  const screenWidth = useScreenWidth();

  const springProps = useSpring({
    scale: pressed ? 0.95 : 1,
    config: { tension: 300, friction: 10 },
  });

  return (
    <animated.View style={{ transform: [{ scale: springProps.scale }] }}>
      <StyledPressable
        screenWidth={screenWidth}
        isHovered={hovered}
        isFocused={focused}
        onPress={onClick}
        onPressIn={() => setPressed(true)}
        onPressOut={() => setPressed(false)}
        {...(Platform.OS === "web"
          ? {
              onMouseOver: () => setHovered(true),
              onMouseOut: () => setHovered(false),
              onFocus: () => setFocused(true),
              onBlur: () => setFocused(false),
              tabIndex: 0,
            }
          : {})}
      >
        <StyledText>{text}</StyledText>
      </StyledPressable>
    </animated.View>
  );
}
