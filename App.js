import React, { useRef, useState } from "react";
import { View, DrawerLayoutAndroid, StatusBar, Modal, Pressable, StyleSheet, Text } from "react-native";
import Header from "./components/header";
import Button from "./components/button";
import Separator from "./components/separator";
import List from "./screens/list";
import Article from "./screens/article";
import {
  LotsOfStyles,
  FixedDimensionsBasics,
  FlexDimensionsBasics,
  PercentageDimensionsBasics,
  FlexBasic,
  FlexDirectionBasics,
  JustifyContentBasics,
  AlignItemsLayout,
  WidthHeightBasics,
  PositionLayout,
  DisplayAnImageWithStyle,
  NativeBaseBasic,
  GlueStackUIBasic,
} from "./screens";

// Array of Object Declaration
  const pageArr = [
    { name: "Lots Of Styles", comp: <LotsOfStyles /> },
    { name: "Fixed Dimensions Basics", comp: <FixedDimensionsBasics /> },
    { name: "Flex Dimensions Basics", comp: <FlexDimensionsBasics /> },
    {
      name: "Percentage Dimensions Basics",
      comp: <PercentageDimensionsBasics />,
    },
    { name: "Flex Basic", comp: <FlexBasic /> },
    { name: "Flex Direction Basics", comp: <FlexDirectionBasics /> },
    { name: "Justify Content Basics", comp: <JustifyContentBasics /> },
    { name: "Align Items Layout", comp: <AlignItemsLayout /> },
    { name: "Width Height Basics", comp: <WidthHeightBasics /> },
    { name: "Position Layout", comp: <PositionLayout /> },
    { name: "Display An Image With Style", comp: <DisplayAnImageWithStyle /> },
    { name: "Native Base Basic", comp: <NativeBaseBasic /> },
    { name: "Gluestack UI Basic", comp: <GlueStackUIBasic /> },
  ];

const App = () => {
    const [page, setPage] = useState("list");
    const [modalVisible, setModalVisible] = useState(false);
    const drawer = useRef(null);

    const changePage = (drawer, pageName) => {
        drawer.current.closeDrawer();
        setPage(pageName);
    };

    const navigationView = () => (
        <View style={{ padding: 30, backgroundColor: "#222222", flex: 1 }}>
            <Button text="List" onPress={() => changePage(drawer, "list")} />
            <Separator height={30} />
            <Button text="Article" onPress={() => changePage(drawer, "article")} />
            <Separator height={30} />
            <Button text="Close" onPress={() => drawer.current.closeDrawer()} />
        </View>
    );

    // Handler untuk membuka modal dari List
    const handleListItemPress = () => {
        setModalVisible(true);
    };

    return (
        <DrawerLayoutAndroid
            ref={drawer}
            drawerWidth={300}
            drawerPosition="left"
            renderNavigationView={navigationView}
        >
            <StatusBar style="light" backgroundColor="#AA0002" />
            <View style={{ flex: 1 }}>
                <Header drawer={drawer} />
                {page == "list" ? <List onItemPress={handleListItemPress} /> : page == "article" ? <Article /> : null}
                <Modal
                    visible={modalVisible}
                    transparent={true}
                    animationType="slide"
                    onRequestClose={() => setModalVisible(false)}
                >
                    <View style={styles.modalBackground}>
                        <View style={styles.modalContainer}>
                            <Article />
                            <Pressable
                                style={styles.closeButton}
                                onPress={() => setModalVisible(false)}
                            >
                                <Text style={{ color: "#fff" }}>Tutup</Text>
                            </Pressable>
                        </View>
                    </View>
                </Modal>
            </View>
        </DrawerLayoutAndroid>
    );
};

const styles = StyleSheet.create({
    modalBackground: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.5)",
        justifyContent: "center",
        alignItems: "center",
    },
    modalContainer: {
        backgroundColor: "#fff",
        borderRadius: 10,
        padding: 10,
        alignItems: "center",
        width: "95%",
        maxHeight: "90%",
    },
    closeButton: {
        backgroundColor: "#2196F3",
        paddingVertical: 10,
        paddingHorizontal: 30,
        borderRadius: 5,
        marginTop: 10,
        marginBottom: 10,
    },
});

export default App;