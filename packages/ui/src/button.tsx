import * as React from "react";
import {
  StyleSheet,
  GestureResponderEvent,
  Text,
  Pressable,
} from "react-native";
import { useSpring, animated } from "@react-spring/native";

export interface ButtonProps {
  text: string;
  onClick?: (event: GestureResponderEvent) => void;
}

export function Button({ text, onClick }: ButtonProps) {
  const [pressed, setPressed] = React.useState(false);

  const springProps = useSpring({
    scale: pressed ? 0.95 : 1,
    config: { tension: 300, friction: 10 },
  });

  return (
    <animated.View style={{ transform: [{ scale: springProps.scale }] }}>
      <Pressable
        style={styles.button}
        onPress={onClick}
        onPressIn={() => setPressed(true)}
        onPressOut={() => setPressed(false)}
      >
        <Text style={styles.text}>{text}</Text>
      </Pressable>
    </animated.View>
  );
}

const styles = StyleSheet.create({
  button: {
    maxWidth: 200,
    textAlign: "center",
    borderRadius: 10,
    paddingTop: 14,
    paddingBottom: 14,
    paddingLeft: 30,
    paddingRight: 30,
    fontSize: 15,
    backgroundColor: "#2f80ed",
  },
  text: {
    color: "white",
  },
});
