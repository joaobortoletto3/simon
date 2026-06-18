import { useState } from 'react'
import {
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native'

function HomeScreen({ navigation }: any) {
    const [menuAberto, setMenuAberto] = useState(false)

    function navegar(tela: string) {
        setMenuAberto(false)
        navigation.navigate(tela)
    }

    function sair() {
        setMenuAberto(false)

        navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }]
        })
    }

    return (
        <View style={styles.container}>
            <View style={styles.topo}>
                <TouchableOpacity
                    style={styles.botaoMenu}
                    onPress={() => setMenuAberto(true)}
                >
                    <Text style={styles.iconeMenu}>☰</Text>
                </TouchableOpacity>

                <View>
                    <Text style={styles.tituloTopo}>Vida360</Text>
                    <Text style={styles.subtituloTopo}>
                        Painel principal
                    </Text>
                </View>
            </View>

            <ScrollView
                contentContainerStyle={styles.conteudo}
                showsVerticalScrollIndicator={false}
            >
                <Text style={styles.boasVindas}>
                    Bem-vindo!
                </Text>

                <Text style={styles.descricao}>
                    Escolha uma opção para acessar as funcionalidades.
                </Text>

                <TouchableOpacity
                    style={styles.card}
                    onPress={() => navegar('ConsultaPessoas')}
                >
                    <View style={styles.iconeContainer}>
                        <Text style={styles.icone}>👤</Text>
                    </View>

                    <View style={styles.cardConteudo}>
                        <Text style={styles.cardTitulo}>Pessoas</Text>

                        <Text style={styles.cardTexto}>
                            Consultar, cadastrar, editar e excluir pessoas
                        </Text>
                    </View>

                    <Text style={styles.seta}>›</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.card}
                    onPress={() => navegar('ConsultaAlunos')}
                >
                    <View style={styles.iconeContainerAzul}>
                        <Text style={styles.icone}>🎓</Text>
                    </View>

                    <View style={styles.cardConteudo}>
                        <Text style={styles.cardTitulo}>Alunos</Text>

                        <Text style={styles.cardTexto}>
                            Consultar e gerenciar alunos
                        </Text>
                    </View>

                    <Text style={styles.seta}>›</Text>
                </TouchableOpacity>

                <View style={styles.cardDesativado}>
                    <View style={styles.iconeContainerVerde}>
                        <Text style={styles.icone}>✅</Text>
                    </View>

                    <View style={styles.cardConteudo}>
                        <Text style={styles.cardTitulo}>Tarefas</Text>

                        <Text style={styles.cardTexto}>
                            Em breve
                        </Text>
                    </View>
                </View>

                <View style={styles.cardDesativado}>
                    <View style={styles.iconeContainerLaranja}>
                        <Text style={styles.icone}>🎯</Text>
                    </View>

                    <View style={styles.cardConteudo}>
                        <Text style={styles.cardTitulo}>Metas</Text>

                        <Text style={styles.cardTexto}>
                            Em breve
                        </Text>
                    </View>
                </View>
            </ScrollView>

            <Modal
                visible={menuAberto}
                transparent
                animationType="fade"
                onRequestClose={() => setMenuAberto(false)}
            >
                <View style={styles.fundoMenu}>
                    <View style={styles.menuLateral}>
                        <View style={styles.menuCabecalho}>
                            <Text style={styles.menuTitulo}>Vida360</Text>

                            <Text style={styles.menuSubtitulo}>
                                Menu principal
                            </Text>
                        </View>

                        <TouchableOpacity
                            style={styles.menuItem}
                            onPress={() => navegar('Home')}
                        >
                            <Text style={styles.menuItemTexto}>
                                🏠 Início
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.menuItem}
                            onPress={() => navegar('ConsultaPessoas')}
                        >
                            <Text style={styles.menuItemTexto}>
                                👤 Pessoas
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.menuItem}
                            onPress={() => navegar('ConsultaAlunos')}
                        >
                            <Text style={styles.menuItemTexto}>
                                🎓 Alunos
                            </Text>
                        </TouchableOpacity>

                        <View style={styles.espacoMenu} />

                        <TouchableOpacity
                            style={styles.botaoSair}
                            onPress={sair}
                        >
                            <Text style={styles.textoSair}>
                                Sair da conta
                            </Text>
                        </TouchableOpacity>
                    </View>

                    <TouchableOpacity
                        style={styles.areaFechar}
                        onPress={() => setMenuAberto(false)}
                    />
                </View>
            </Modal>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f1f5f9'
    },
    topo: {
        paddingTop: 52,
        paddingHorizontal: 22,
        paddingBottom: 20,
        backgroundColor: '#4f46e5',
        flexDirection: 'row',
        alignItems: 'center'
    },
    botaoMenu: {
        width: 46,
        height: 46,
        borderRadius: 13,
        backgroundColor: 'rgba(255,255,255,0.18)',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 14
    },
    iconeMenu: {
        color: '#ffffff',
        fontSize: 25,
        fontWeight: 'bold'
    },
    tituloTopo: {
        color: '#ffffff',
        fontSize: 24,
        fontWeight: 'bold'
    },
    subtituloTopo: {
        color: '#e0e7ff',
        marginTop: 2
    },
    conteudo: {
        padding: 20,
        paddingBottom: 40
    },
    boasVindas: {
        color: '#0f172a',
        fontSize: 28,
        fontWeight: 'bold'
    },
    descricao: {
        color: '#64748b',
        fontSize: 15,
        lineHeight: 21,
        marginTop: 5,
        marginBottom: 22
    },
    card: {
        backgroundColor: '#ffffff',
        borderRadius: 18,
        padding: 17,
        marginBottom: 14,
        flexDirection: 'row',
        alignItems: 'center',
        elevation: 3
    },
    cardDesativado: {
        backgroundColor: '#ffffff',
        borderRadius: 18,
        padding: 17,
        marginBottom: 14,
        flexDirection: 'row',
        alignItems: 'center',
        opacity: 0.6
    },
    iconeContainer: {
        width: 56,
        height: 56,
        borderRadius: 17,
        backgroundColor: '#ede9fe',
        justifyContent: 'center',
        alignItems: 'center'
    },
    iconeContainerAzul: {
        width: 56,
        height: 56,
        borderRadius: 17,
        backgroundColor: '#dbeafe',
        justifyContent: 'center',
        alignItems: 'center'
    },
    iconeContainerVerde: {
        width: 56,
        height: 56,
        borderRadius: 17,
        backgroundColor: '#dcfce7',
        justifyContent: 'center',
        alignItems: 'center'
    },
    iconeContainerLaranja: {
        width: 56,
        height: 56,
        borderRadius: 17,
        backgroundColor: '#ffedd5',
        justifyContent: 'center',
        alignItems: 'center'
    },
    icone: {
        fontSize: 28
    },
    cardConteudo: {
        flex: 1,
        marginLeft: 15
    },
    cardTitulo: {
        color: '#0f172a',
        fontSize: 19,
        fontWeight: 'bold'
    },
    cardTexto: {
        color: '#64748b',
        fontSize: 14,
        lineHeight: 19,
        marginTop: 4
    },
    seta: {
        color: '#94a3b8',
        fontSize: 32,
        marginLeft: 8
    },
    fundoMenu: {
        flex: 1,
        flexDirection: 'row',
        backgroundColor: 'rgba(15, 23, 42, 0.55)'
    },
    menuLateral: {
        width: 285,
        backgroundColor: '#ffffff',
        paddingTop: 60,
        paddingHorizontal: 20,
        paddingBottom: 28
    },
    areaFechar: {
        flex: 1
    },
    menuCabecalho: {
        marginBottom: 28
    },
    menuTitulo: {
        color: '#4f46e5',
        fontSize: 29,
        fontWeight: 'bold'
    },
    menuSubtitulo: {
        color: '#64748b',
        marginTop: 4
    },
    menuItem: {
        backgroundColor: '#f8fafc',
        padding: 15,
        borderRadius: 12,
        marginBottom: 11
    },
    menuItemTexto: {
        color: '#0f172a',
        fontSize: 16,
        fontWeight: 'bold'
    },
    espacoMenu: {
        flex: 1
    },
    botaoSair: {
        backgroundColor: '#ef4444',
        padding: 15,
        borderRadius: 12,
        alignItems: 'center'
    },
    textoSair: {
        color: '#ffffff',
        fontSize: 15,
        fontWeight: 'bold'
    }
})

export default HomeScreen