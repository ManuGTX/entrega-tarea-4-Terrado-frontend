import { ImageStyle } from "expo-image";
import { useEffect, useState } from "react";
import {
  FlatList, Image, Modal, Pressable, Text, TextInput, TextStyle, View, ViewStyle
} from "react-native";

type Producto = {
  id: number;
  titulo: string;
  precio: string;
  descripcion: string;
  imagen: string;
};

const API_URL = 'http://192.168.1.12:3000'; //cambiar por la ip de TU servidor express

export default function Galeria() {
  const containerStyles: ViewStyle = {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    width: "100%"
  }

  const textStyle : TextStyle = {
    textAlign: "center",
    fontSize: 20,
    paddingBottom: 10
  }

  const buttonTextStyle : TextStyle = {
    color: "white",
    fontSize: 20,
  }

  const inputStyle : TextStyle = {
    color: "black",
    borderWidth: 1,
    borderColor: "rgba(50, 49, 49, 1)",
    padding: 10,
    width: "85%",
    height: "10%",
    fontSize: 20,
    marginVertical: 10,
    borderRadius: 5,
  }

  const buttonStyles : ViewStyle = {
    backgroundColor: "rebeccapurple",
    width: "85%",
    height: "8%",
    marginTop: 10,
    justifyContent: "center", 
    alignItems: "center",
  }

  const cancelButtonStyles : ViewStyle = {
    backgroundColor: "darkred",
    width: "85%",
    height: "8%",
    marginTop: 10,
    justifyContent: "center", 
    alignItems: "center",
  }

  const itemStyles : ViewStyle = {
    flexDirection: "row",
    padding: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderRadius: 6,
    alignItems: "center",
  }

  const imageStyles : ImageStyle = {
    width: 150, 
    height: 150, 
    marginRight: 10
  }

  const favoritoStyles : ViewStyle = { backgroundColor: "#ffe680" };

  const modalBackgroundStyles : ViewStyle = {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  }

  const textBackgroundStyle : ViewStyle = {
    alignItems: "center",
    width: 200,
    backgroundColor: "white",
    padding: 10,
    margin: 10,
    borderBlockColor: "black",
    borderWidth: 2
  }

  const listStyles : ViewStyle = {
    width: "85%",
  }

  const [filtro, setFiltro] = useState("");
  const [seleccionado, setSeleccionado] = useState<Producto | null>(null);
  const [resizeMode, setResizeMode] = useState<"cover" | "contain" | "stretch">("cover");
  const [favoritos, setFavoritos] = useState<number[]>([]);

  const [productos, setProductos] = useState<Producto[]>([]);
  const [itemModal, setItemModal] = useState(false);

  const [titulo, setTitulo] = useState("");
  const [precio, setPrecio] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [imagenURL, setImagenURL] = useState(""); 

  useEffect(() => {
    async function fetchProductos() {
      try {
        const response = await fetch(`${API_URL}/products`); 
        const data = await response.json();
        setProductos(data);
      } catch (err) {
        console.error("Error fetching productos:", err);
      }
    }

    fetchProductos();
  }, []);


  // productos filtrados por título
  const filtrados = productos.filter(p =>
    p.titulo.toLowerCase().includes(filtro.toLowerCase())
  );

  function toggleFavorito(id: number) {
    setFavoritos(prev =>
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  }

  function toggleItemModal() {
    setItemModal(prev => !prev);
  }

  const handleAddProducto = async () => {
    try {
      let imagen = imagenURL;

      const nuevoProducto = { titulo, precio, descripcion, imagen };

      const response = await fetch(`${API_URL}/products`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nuevoProducto),
      });

      const data = await response.json();
      console.log("Producto agregado:", data);

      setProductos(prev => [...prev, data]);

      // limpiar form
      setTitulo("");
      setPrecio("");
      setDescripcion("");
      setImagenURL("");

      // cerrar modal
      toggleItemModal();

    } catch (error) {
      console.error("Error agregando producto:", error);
    }
  };

  return (
    <View style={containerStyles}>
      <Pressable style={buttonStyles} onPress={toggleItemModal}>
        <Text style={buttonTextStyle}>Nuevo Producto</Text>
      </Pressable>

      <TextInput
        style={inputStyle}
        placeholderTextColor="gray"
        placeholder="Buscar producto..."
        value={filtro}
        onChangeText={setFiltro}
      />

      <FlatList
        style={listStyles}
        data={filtrados}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => {
          const esFavorito = favoritos.includes(item.id);
          return (
            <Pressable
              style={[itemStyles, esFavorito && favoritoStyles]}
              onPress={() => setSeleccionado(item)}
              onLongPress={() => toggleFavorito(item.id)}
            >
              <Image source={{uri: item.imagen}} style={imageStyles} resizeMode="contain" />
              <View>
                <Text style={textStyle}>{item.titulo}</Text>
                <Text>{item.precio}</Text>
              </View>
            </Pressable>
          );
        }}
      />

      <Modal visible={seleccionado !== null} transparent={true}>
        <View style={modalBackgroundStyles}>
          <View style={containerStyles}>
            {seleccionado ?
              <>
                <Image
                  source={{uri: seleccionado.imagen}}
                  style={imageStyles}
                  resizeMode={resizeMode}
                />

                <View style={textBackgroundStyle}>
                  <Text style={textStyle}>{seleccionado.titulo}</Text>
                  <Text>{seleccionado.descripcion}</Text>
                </View>

                <Pressable style={buttonStyles} onPress={() => setResizeMode("cover")}>
                  <Text style={buttonTextStyle}>Cover</Text>
                </Pressable>
                <Pressable style={buttonStyles} onPress={() => setResizeMode("contain")}>
                  <Text style={buttonTextStyle}>Contain</Text>
                </Pressable>
                <Pressable style={buttonStyles}onPress={() => setResizeMode("stretch")}>
                  <Text style={buttonTextStyle}>Stretch</Text>
                </Pressable>

                <Pressable style={cancelButtonStyles} onPress={() => setSeleccionado(null)}>
                  <Text style={buttonTextStyle}>Cerrar</Text>
                </Pressable>
              </>
              : null}
          </View>
        </View>
      </Modal>

      <Modal visible={itemModal}>
        <View style={modalBackgroundStyles}>
          <View style={containerStyles}>

            <TextInput
              placeholder="Título"
              value={titulo}
              onChangeText={setTitulo}
              style={inputStyle}
            />
            <TextInput
              placeholder="Precio"
              value={precio}
              onChangeText={setPrecio}
              style={inputStyle}
            />
            <TextInput
              placeholder="Descripción"
              value={descripcion}
              onChangeText={setDescripcion}
              style={inputStyle}
            />
            <TextInput
              placeholder="URL de la imagen"
              value={imagenURL}
              onChangeText={setImagenURL}
              style={inputStyle}
            />

            <Pressable style={buttonStyles} onPress={handleAddProducto}>
              <Text style={buttonTextStyle}>Añadir</Text>
            </Pressable>

            <Pressable style={cancelButtonStyles} onPress={toggleItemModal}>
              <Text style={buttonTextStyle}>Cancelar</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}