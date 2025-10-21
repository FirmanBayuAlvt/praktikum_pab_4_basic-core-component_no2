import React, { useState } from "react";
import { ScrollView, Image, View, Text, StyleSheet, Modal, Pressable } from "react-native";
import Separator from "../components/separator";
import Button from "../components/button";

// Functional Component
const Article = () => {
    const [modalVisible, setModalVisible] = useState(false);

    const buttonHandler = () => {
        setModalVisible(true);
    };

    return (
        <ScrollView>
            <Image
                source={{
                    uri:
                        "https://b3338070.smushcdn.com/3338070/wp-content/uploads/2024/03/logo-telkom-university-surabaya-color-300x133.png?lossy=2&strip=1&webp=1",
                }}
                style={styles.logo}
            />
            <View style={styles.titleView}>
                <Text style={styles.title}>
                    Solusi Inovatif Penurunan Angka Stunting, Mahasiswa Telkom University Sabet Penghargaan di Innovillage 2023
                </Text>
            </View>
            <View style={styles.content}>
                <Image
                    source={{
                        uri:
                            "https://b3338070.smushcdn.com/3338070/wp-content/uploads/2024/03/Innovillage-2023-1200x600.jpeg?lossy=2&strip=1&webp=1",
                    }}
                    style={styles.mainImage}
                />
                <Separator height={10} />
                <Text>
                    <Text style={{ fontWeight: "bold" }}>Surabaya, Maret 2024</Text> -
                    Gelombang kebanggaan kembali datang bagi Telkom University Surabaya, tim mahasiswa Telkom University Surabaya yang menamakan diri mereka Connect Care Pediatrics berhasil meraih prestasi gemilang dalam
                    kompetisi Innovillage 2023 yang diumumkan pada tanggal 09 Maret 2024, bertempat di Auditorium Gedung Damar, Telkom University. Sebuah
                    kompetisi sosial project bergengsi ini diselenggarakan untuk mewadahi mahasiswa untuk melakukan kegiatan sosial di tengah-tengah masyarakat yang dapat mengatasi permasalahan yang dihadapi. Innovillage yang
                    telah memasuki tahun ketiga ini mengangkat tema "Empowering Young Sociopreneur for National Development."
                </Text>
                <Separator height={10} />
                <Text>
                    Melalui inovasi proyek berjudul "Pembuatan IoT dan Perancangan Website 'Connect Pediatrics' Untuk Monitoring Kesehatan Balita pada Posyandu", tim yang digawangi oleh Rendy Adi Fatma Saputra, Daffa Fakhuddin
                    Arrozy, dan Johanes Abner Sebastian, bersama dengan dosen pembimbing Eka Sari Oktarina S.Kom, M.Eng, berhasil menciptakan inovasi luar
                    biasa yang mendukung tujuan pembangunan berkelanjutan. Dan
                    mengantarkan mereka meraih predikat "Best Stunting Reduction Solution".
                </Text>
                <Separator height={10} />
                <Text>
                    "Proyek ini fokus pada penurunan angka stunting dengan menghadirkan
                    solusi inovatif berupa alat IoT yang terintegrasi dengan website. Alat ini tidak hanya mengukur berat badan dan tinggi badan balita, tetapi
                    juga merekam data secara otomatis ke dalam database yang dapat diakses oleh orang tua. Informasi ini juga mempermudah pekerjaan bidan di
                    Posyandu dalam penginputan data ke EPPGBM." jelas Rendy
                </Text>
                <Separator height={10} />
                <Text>
                    Sementara itu, anggota tim lainnya berbagi pengalaman yang menurutnya berkesan selama menjalankan proyek, "Program Innovillage ini seru dan memotivasi. Kami banyak keluar dari zona nyaman, menerapkan materikuliah ke dalam kehidupan nyata masyarakat." Ujar Daffa, di tempat yang sama Johanes menambahkan, "Kami belajar bagaimana berinteraksi dengan masyarakat yang jarang terpapar teknologi, serta melihat
                    permasalahan dari sudut pandang baru."
                </Text>
                <Separator height={10} />
                <Text>
                    Keberhasilan tim mahasiswa Connect Care Pediatrics ini bukan hanya sekadar pencapaian dalam sebuah kompetisi, melainkan bukti nyata
                    kemampuan mereka dalam menerapkan pengetahuan dan keterampilan untuk memecahkan permasalahan sehari-hari. Prestasi ini diharapkan menjadi sumber inspirasi bagi mahasiswa lainnya untuk mengambil risiko,
                    menerapkan ilmu yang mereka pelajari, dan menjadi agen perubahan dalam membangun bangsa.
                </Text>
                <Separator height={10} />
                <Text>
                    Detail menarik dari proyek innovillage ini bisa langsung dilihat di Instagram connectcare.pediatrics
                </Text>
                <Separator height={10} />
                <Text style={{ fontWeight: "bold" }}>Surabaya, Maret 2024</Text>
                <Separator height={10} />
                <View style={{ backgroundColor: "gray", height: 1 }} />
                <Separator height={20} />
                <Button text="Share" onPress={buttonHandler} />
                <Separator height={70} />
            </View>
            <Modal
                visible={modalVisible}
                transparent={true}
                animationType="slide"
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.modalBackground}>
                    <View style={styles.modalContainer}>
                        <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 10 }}>Bagikan Artikel</Text>
                        <Text style={{ textAlign: "center", marginBottom: 20 }}>
                            Artikel siap dibagikan ke teman-temanmu!
                        </Text>
                        <Pressable
                            style={styles.closeButton}
                            onPress={() => setModalVisible(false)}
                        >
                            <Text style={{ color: "#fff" }}>Tutup</Text>
                        </Pressable>
                    </View>
                </View>
            </Modal>
        </ScrollView>
    );
};

// Styles
const styles = StyleSheet.create({
    logo: {
        height: 100,
        resizeMode: "contain", marginVertical: 15,
    },
    titleView: {
        paddingHorizontal: 15,
        paddingVertical: 20,
        backgroundColor: "#eeeeee",
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
    },
    mainImage: {
        height: 220,
        resizeMode: "contain",
    },
    content: {
        padding: 15,
    },
    modalBackground: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.5)",
        justifyContent: "center",
        alignItems: "center",
    },
    modalContainer: {
        backgroundColor: "#fff",
        borderRadius: 10,
        padding: 20,
        alignItems: "center",
        width: "80%",
    },
    closeButton: {
        backgroundColor: "#2196F3",
        paddingVertical: 10,
        paddingHorizontal: 30,
        borderRadius: 5,
        marginTop: 10,
    },
});

export default Article;