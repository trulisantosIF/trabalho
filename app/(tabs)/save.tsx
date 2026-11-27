import Ionicons from "@expo/vector-icons/Ionicons";
import React, { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface TopicItem {
  id: string;
  title: string;
  bullets: string[];
}

const TOPICS: TopicItem[] = [
  {
    id: "ecologia",
    title: "Ecologia",
    bullets: [
      "Cadeias e teias alimentares",
      "Relações ecológicas (intraespecíficas e interespecíficas, como o mutualismo)",
      "Ciclos biogeoquímicos (água, carbono, nitrogênio)",
      "Impactos ambientais, poluição, aquecimento global e efeito estufa",
      "Biomas brasileiros e sucessão ecológica",
      "Dinâmica populacional e nicho ecológico",
    ],
  },
  {
    id: "fisiologia",
    title: "Fisiologia Humana e Animal",
    bullets: [
      "Sistema digestório, enzimático e absorção de nutrientes",
      "Sistemas cardiovascular e respiratório (hematose e transporte de gases)",
      "Sistema nervoso e endócrino (regulação hormonal e homeostase)",
      "Sistema imunológico, vacinas e soros",
      "Sistema excretor e osmorregulação",
    ],
  },
  {
    id: "botanica",
    title: "Botânica",
    bullets: [
      "Grupos vegetais: Briófitas, Pteridófitas, Gimnospermas e Angiospermas",
      "Fisiologia vegetal: fotossíntese, transpiração e condução de seiva",
      "Hormônios vegetais (auxinas, giberelinas, etileno) e tropismos",
      "Adaptações morfofisiológicas aos biomas brasileiros",
    ],
  },
];

export default function Index() {
  const [expandedId, setExpandedId] = useState<string | null>("ecologia");

  const toggleCard = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor="#24421F" barStyle="light-content" />
      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Conteúdos ENEM</Text>
          <Text style={styles.sectionSubtitle}>
            Tópicos com maior incidência histórica no exame
          </Text>
        </View>

        <View style={styles.cardsList}>
          {TOPICS.map((topic) => {
            const isExpanded = expandedId === topic.id;

            return (
              <View key={topic.id} style={styles.cardGlowWrapper}>
                <TouchableOpacity
                  style={[
                    styles.card,
                    isExpanded ? styles.cardExpanded : styles.cardCollapsed,
                  ]}
                  onPress={() => toggleCard(topic.id)}
                  activeOpacity={0.85}
                >
                  <View style={styles.cardHeaderRow}>
                    <Text style={styles.cardTitle}>{topic.title}</Text>
                    <Ionicons
                      name={isExpanded ? "chevron-down" : "chevron-forward"}
                      size={26}
                      color="#6E6E6E"
                    />
                  </View>

                  {isExpanded && (
                    <View style={styles.bulletList}>
                      {topic.bullets.map((bullet, index) => (
                        <View key={index} style={styles.bulletRow}>
                          <Text style={styles.bulletDot}>•</Text>
                          <Text style={styles.bulletText}>{bullet}</Text>
                        </View>
                      ))}
                    </View>
                  )}
                </TouchableOpacity>
              </View>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#24421F",
  },
  content: {
    flex: 1,
    backgroundColor: "#F6F5F3",
  },
  contentContainer: {
    paddingTop: 18,
    paddingBottom: 36,
  },
  sectionHeader: {
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  sectionTitle: {
    color: "#000000",
    fontSize: 25,
    fontWeight: "700",
    letterSpacing: 0.2,
  },
  sectionSubtitle: {
    color: "#7A7A7A",
    fontSize: 15,
    marginTop: 4,
  },
  cardsList: {
    paddingHorizontal: 24,
    gap: 28,
  },
  cardGlowWrapper: {
    borderRadius: 28,
    backgroundColor: "#F4F5F4",
    shadowColor: "#4CE838",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.65,
    shadowRadius: 12,
    elevation: 8,
    boxShadow: "0px 0px 14px rgba(76, 232, 56, 0.55)",
  },
  card: {
    backgroundColor: "#F4F5F4",
    borderRadius: 28,
    borderWidth: 1,
    borderColor: "#23491E",
    paddingHorizontal: 22,
  },
  cardExpanded: {
    paddingTop: 22,
    paddingBottom: 26,
  },
  cardCollapsed: {
    paddingVertical: 24,
  },
  cardHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  cardTitle: {
    color: "#000000",
    fontSize: 18.5,
    fontWeight: "700",
    flex: 1,
    paddingRight: 8,
  },
  bulletList: {
    marginTop: 14,
    gap: 5,
  },
  bulletRow: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  bulletDot: {
    color: "#1A1A1A",
    fontSize: 14,
    lineHeight: 20,
    width: 14,
  },
  bulletText: {
    color: "#1A1A1A",
    fontSize: 13.5,
    lineHeight: 20,
    flex: 1,
  },
});