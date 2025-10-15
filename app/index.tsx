import { useState } from "react";
import { Pressable, Text, View, ViewStyle } from "react-native";

type TarjetaProps = {
  name: string;
};

function Tarjeta(props : TarjetaProps) { 
  let tarjetaStyles : ViewStyle = { 
    width: "80%",
    height: "20%",
    justifyContent: "center", 
    alignItems: "center",  
    backgroundColor: "darkslategrey",
  }

  let textStyles = {
    color: "white",
  }
  
  const [touched, setTouched] = useState(false);

  const updateTarjeta = () => {
    setTouched(!touched);
  };

  if (touched) {
    tarjetaStyles.backgroundColor = "grey";
    textStyles.color = "black";
  } else {
    tarjetaStyles.backgroundColor = "darkslategrey";
    textStyles.color = "white";
  }

  return ( 
    <Pressable style={tarjetaStyles} onPress={updateTarjeta}>
      <Text style={textStyles}>{props.name}</Text>
    </Pressable>
  ); 
} 

export default function Tarjetas() {
  const containerStyles: ViewStyle = {
    flex: 1,
    justifyContent: "space-evenly",
    alignItems: "center",
  }

  return (
    <View style={containerStyles}> 
      <Tarjeta name="Tarjeta 1"/>
      <Tarjeta name="Tarjeta 2"/>
      <Tarjeta name="Tarjeta 3"/>
    </View> 
  );
}