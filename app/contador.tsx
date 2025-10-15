import { useState } from "react";
import { Pressable, Text, TextStyle, View, ViewStyle } from "react-native";

function Clicker() {
  const buttonStyles : ViewStyle = {
    backgroundColor: "rebeccapurple",
    width: "80%",
    height: "15%",
    justifyContent: "center", 
    alignItems: "center",
  }

  const textStyle : TextStyle = {
    textAlign: "center",
    fontSize: 30,
    color: "white"
  }
  
  const [state, setState] = useState({ clicks: 0 });

  function updateClicks(numClicks : number){
    setState({ clicks: state.clicks + numClicks })
  };
  
  return (
    <Pressable style={buttonStyles} onPress={() => updateClicks(1)}>
      <Text style={textStyle}>{state.clicks} clicks</Text>
    </Pressable>
  );
};

export default function Contador() {
  const containerStyles: ViewStyle = {
    flex: 1,
    justifyContent: "space-evenly",
    alignItems: "center",
  }

  return (
    <View style={containerStyles}> 
      <Clicker/>
    </View> 
  );
}

