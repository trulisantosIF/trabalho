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
    id: "porifera",
    title: "Poríferos",
    bullets: [
      "Poríferos (Porifera)",
      "Exemplo: Esponjas marinhas e de água doce.",
      "Características: Animais simples, sésseis (fixos ao substrato), sem tecidos verdadeiros ou órgãos definidos, com corpo cheio de poros e digestão intracelular.",
    ],
  },
  {
    id: "cnidaria",
    title: "Cnidários",
    bullets: [
      "Cnidários (Cnidaria)",
      "Exemplo: Águas-vivas (medusas), anêmonas-do-mar e corais.",
      "Características: Diploblásticos, possuem simetria radial e células urticantes chamadas cnidócitos.",
    ],
  },
  {
    id: "platyhelmintes",
    title: "Platelmintos",
    bullets: [
      "Platelmintos (Platyhelminthes)",
      "Exemplo: Planárias, tênias e esquistossomos.",
      "Características: Vermes de corpo achatado, triblásticos e acelomados, com simetria bilateral e sistema digestório incompleto.",
    ],
  },
  {
    id: "nematoda",
    title: "Nematelmintos",
    bullets: [
      "Nematelmintos ou Nematódeos (Nematoda)",
      "Exemplo: Lombrigas (Ascaris lumbricoides) e oxiúros.",
      "Características: Vermes de corpo cilíndrico, triblásticos e pseudocelomados, com sistema digestório completo.",
    ],
  },
  {
    id: "annelida",
    title: "Anelídeos",
    bullets: [
      "Anelídeos (Annelida)",
      "Exemplo: Minhocas e sanguessugas.",
      "Características: Corpo cilíndrico e segmentado (metameria), triblásticos celomados e com sistema circulatório fechado.",
    ],
  },
  {
    id: "mollusca",
    title: "Moluscos",
    bullets: [
      "Moluscos (Mollusca)",
      "Exemplo: Polvos, lulas, ostras, caracóis e mariscos.",
      "Características: Corpo mole (muitos protegidos por concha calcária), com presença de um pé muscular e um manto.",
    ],
  },
  {
    id: "arthropoda",
    title: "Artrópodes",
    bullets: [
      "Artrópodes (Arthropoda)",
      "Exemplo: Insetos (formigas, besouros), aracnídeos (aranhas), crustáceos (caranguejos) e miriápodes.",
      "Características: É o maior filo do reino animal; possuem exoesqueleto de quitina, corpo segmentado e apêndices articulados (patas e antenas).",
    ],
  },
  {
    id: "echinodermata",
    title: "Equinodermos",
    bullets: [
      "Equinodermos (Echinodermata)",
      "Exemplo: Estrelas-do-mar, ouriços-do-mar e pepinos-do-mar.",
      "Características: Exclusivamente marinhos, possuem endoesqueleto calcário, sistema aquífero (ambulacrário) e simetria radial na fase adulta.",
    ],
  },
  {
    id: "chordata",
    title: "Cordados",
    bullets: [
      "Cordados (Chordata)",
      "Exemplo: Peixes, anfíbios, répteis, aves e mamíferos (incluindo os seres humanos).",
      "Características: Presença de notocorda, tubo nervoso dorsal, fendas faringianas e cauda pós-anal em alguma fase da vida.",
    ],
  },
];

export default function Index() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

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
        <View style={styles.heroCard}>
          <Text style={styles.heroTitle}>
            Explorando a vida{"\n"}selvagem
          </Text>
          <Text style={styles.heroDescription}>
            Consulte os tópicos essenciais de Zoologia, Famílias e as
            Classificações biológicas.
          </Text>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Zoologia</Text>
          <Text style={styles.sectionSubtitle}>
            Estudo do Reino Animal e biodiversidade
          </Text>
        </View>

        <View style={styles.infoCardWrapper}>
          <View style={styles.infoCard}>
            <Text style={styles.infoText}>
              A zoologia é a área da biologia que estuda a vida dos animais,
              compreendendo suas espécies e características tais como a
              estrutura, a fisiologia, evolução e o comportamento desses{" "}
              <Text style={styles.underlinedText}>seres vivos</Text> em seu{" "}
              <Text style={styles.underlinedText}>habitat natural</Text>. De um
              modo geral, pode-se dizer que os animais são classificados em
              seres pluricelulares (possuem várias células), eucariontes (possui
              a carioteca), heterótrofos (não produz o próprio alimento), e
              aeróbicos (necessitam de oxigênio para sobreviver).
            </Text>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>O Reino Animal</Text>
          <Text style={styles.sectionSubtitle}>
            Os principais filos da biologia.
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
    backgroundColor: "#F4F5F4",
  },
  contentContainer: {
    paddingTop: 24,
    paddingBottom: 36,
  },
  heroCard: {
    backgroundColor: "#134E09",
    marginHorizontal: 28,
    borderRadius: 24,
    paddingVertical: 22,
    paddingHorizontal: 22,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.18,
    shadowRadius: 5,
    elevation: 4,
  },
  heroTitle: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "bold",
    lineHeight: 26,
  },
  heroDescription: {
    color: "#8CE84B",
    fontSize: 16,
    lineHeight: 22,
    marginTop: 14,
    fontWeight: "400",
  },
  sectionHeader: {
    marginTop: 26,
    marginHorizontal: 18,
  },
  sectionTitle: {
    color: "#000000",
    fontSize: 24,
    fontWeight: "600",
  },
  sectionSubtitle: {
    color: "#6E6E6E",
    fontSize: 15.5,
    marginTop: 4,
  },
  infoCardWrapper: {
    marginTop: 18,
    marginHorizontal: 38,
    borderRadius: 28,
    backgroundColor: "#EAEAEA",
    shadowColor: "#4CE838",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.75,
    shadowRadius: 12,
    elevation: 10,
    boxShadow: "0px 0px 14px rgba(76, 232, 56, 0.55)",
  },
  infoCard: {
    backgroundColor: "#EAEAEA",
    borderRadius: 28,
    borderWidth: 1,
    borderColor: "#2E2E2E",
    paddingVertical: 20,
    paddingHorizontal: 18,
  },
  infoText: {
    color: "#1A1A1A",
    fontSize: 14,
    lineHeight: 21,
    textAlign: "center",
  },
  underlinedText: {
    textDecorationLine: "underline",
  },
  cardsList: {
    marginTop: 26,
    paddingHorizontal: 28,
    gap: 20,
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
    paddingBottom: 24,
  },
  cardCollapsed: {
    paddingVertical: 20,
  },
  cardHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  cardTitle: {
    color: "#000000",
    fontSize: 18,
    fontWeight: "700",
    flex: 1,
    paddingRight: 8,
  },
  bulletList: {
    marginTop: 14,
    gap: 6,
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