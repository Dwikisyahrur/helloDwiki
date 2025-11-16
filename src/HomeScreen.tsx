import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import PaymentMenu from "./PaymentMenu";
import PromoCard from "./PromoCard";

const HomeScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Hello Andre,</Text>
      <Text style={styles.subtitle}>Your available balance</Text>
      <Text style={styles.balance}>Rp. 5.000</Text>

      <Text style={styles.sectionTitle}>Payment List</Text>
      <PaymentMenu />
      <PromoCard />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: "#fff", flex: 1 },
  title: { fontSize: 22, fontWeight: "700" },
  subtitle: { marginTop: 8 },
  balance: { fontSize: 30, fontWeight: "bold", marginTop: 15 },
  sectionTitle: { marginTop: 20, fontSize: 18, fontWeight: "700" },
});

export default HomeScreen;
