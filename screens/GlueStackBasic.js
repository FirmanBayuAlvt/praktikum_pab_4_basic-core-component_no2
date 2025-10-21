import React from "react";
import { View, Text, StyleSheet } from "react-native";

const GlueStackUIBasic = () => {
    return (
        <View style={styles.center}>
            <Text style={styles.heading}>Gluestack UI</Text>
            <Text style={styles.sub}>
                Paket "@gluestack-ui/themed" tidak terpasang. Install paket tersebut untuk fitur penuh.
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    center: { flex: 1, alignItems: "center", justifyContent: "center", padding: 20 },
    heading: { fontSize: 20, fontWeight: "700", marginBottom: 8 },
    sub: { textAlign: "center", color: "#666" },
});

export default GlueStackUIBasic;