import React from 'react';
import { View, Switch } from 'react-native';

const ToggleSwitch = ({ isEnabled, toggleSwitch }) => {
  return (
    <View>
      <Switch
        style={{ transform: [{ scaleX: 1.5 }, { scaleY: 1.5 }] }}
        trackColor={{ false: "gray", true: "green" }}
        thumbColor={isEnabled ? "white" : "white"}
        onValueChange={toggleSwitch}
        value={isEnabled}
      />
    </View>
  );
};

export default ToggleSwitch;
