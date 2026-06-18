import { useEffect, useState } from 'react'
import {
    ActivityIndicator,
    Alert,
    FlatList,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native'

import api from '../api/api'
import { Aluno } from '../types/Aluno'

function ConsultaAlunosScreen({ navigation }: any) {

    const [alunos, setAlunos] = useState<Aluno[]>([])
    const [busca, setBusca] = useState('')
    const [carregando, setCarregando] = useState(false)

    useEffect(() => {
        buscarAlunos()
    }, [])

    async function buscarAlunos() {
        try {
            setCarregando(true)

            const response = await api.get('/alunos')

            setAlunos(response.data)

        } catch (error: any) {

            console.log('STATUS:', error.response?.status)
            console.log('DATA:', error.response?.data)
            console.log('MESSAGE:', error.message)

            Alert.alert(
                'Erro',
                'Não foi possível buscar os alunos'
            )

        } finally {
            setCarregando(false)
        }
    }

    async function excluirAluno(id?: number) {
        if (!id) {
            return
        }

        Alert.alert(
            'Confirmar exclusão',
            'Deseja realmente excluir este aluno?',
            [
                {
                    text: 'Cancelar',
                    style: 'cancel'
                },
                {
                    text: 'Excluir',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await api.delete(`/alunos/${id}`)

                            Alert.alert(
                                'Sucesso',
                                'Aluno excluído com sucesso'
                            )

                            buscarAlunos()

                        } catch (error) {
                            Alert.alert(
                                'Erro',
                                'Não foi possível excluir o aluno'
                            )
                        }
                    }
                }
            ]
        )
    }

    const alunosFiltrados = alunos.filter((aluno) => {
        const textoBusca = busca.toLowerCase()

        return (
            aluno.nome.toLowerCase().includes(textoBusca) ||
            aluno.email.toLowerCase().includes(textoBusca) ||
            aluno.turma.toLowerCase().includes(textoBusca) ||
            aluno.status.toLowerCase().includes(textoBusca)
        )
    })

    return (
        <View style={styles.container}>

            <View style={styles.topo}>

                <View>
                    <Text style={styles.titulo}>
                        Consulta de Alunos
                    </Text>

                    <Text style={styles.subtitulo}>
                        Busque, visualize ou exclua alunos
                    </Text>
                </View>

            </View>

            <TextInput
                style={styles.inputBusca}
                placeholder="Buscar por nome, email, turma ou status"
                placeholderTextColor="#94a3b8"
                value={busca}
                onChangeText={setBusca}
            />

            <View style={styles.botoesTopo}>

                <TouchableOpacity
                    style={styles.botaoNovo}
                    onPress={() => navigation.navigate('CadastroAluno')}
                >
                    <Text style={styles.textoBotao}>
                        Novo aluno
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.botaoVoltar}
                    onPress={() => navigation.navigate('Home')}
                >
                    <Text style={styles.textoBotao}>
                        Dashboard
                    </Text>
                </TouchableOpacity>

            </View>

            <Text style={styles.total}>
                Total de alunos: {alunosFiltrados.length}
            </Text>

            {
                carregando ? (
                    <ActivityIndicator
                        color="#ffffff"
                        size="large"
                        style={styles.loading}
                    />
                ) : (
                    <FlatList
                        data={alunosFiltrados}
                        keyExtractor={(item) => String(item.id)}
                        showsVerticalScrollIndicator={false}
                        ListEmptyComponent={
                            <Text style={styles.semDados}>
                                Nenhum aluno encontrado
                            </Text>
                        }
                        renderItem={({ item }) => (
                            <View style={styles.cardAluno}>

                                <View style={styles.cardLinhaTopo}>
                                    <Text style={styles.nomeAluno}>
                                        {item.nome}
                                    </Text>

                                    <Text style={styles.status}>
                                        {item.status}
                                    </Text>
                                </View>

                                <Text style={styles.infoAluno}>
                                    Idade: {item.idade}
                                </Text>

                                <Text style={styles.infoAluno}>
                                    Email: {item.email}
                                </Text>

                                <Text style={styles.infoAluno}>
                                    Telefone: {item.telefone}
                                </Text>

                                <Text style={styles.infoAluno}>
                                    Turma: {item.turma}
                                </Text>

                                <TouchableOpacity
                                    style={styles.botaoExcluir}
                                    onPress={() => excluirAluno(item.id)}
                                >
                                    <Text style={styles.textoBotao}>
                                        Excluir
                                    </Text>
                                </TouchableOpacity>

                            </View>
                        )}
                    />
                )
            }

        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0f172a',
        padding: 24
    },
    topo: {
        marginTop: 30,
        marginBottom: 18
    },
    titulo: {
        color: '#ffffff',
        fontSize: 30,
        fontWeight: 'bold'
    },
    subtitulo: {
        color: '#cbd5e1',
        fontSize: 15,
        marginTop: 6
    },
    inputBusca: {
        backgroundColor: '#ffffff',
        borderRadius: 12,
        padding: 14,
        fontSize: 15,
        color: '#111827',
        marginBottom: 14
    },
    botoesTopo: {
        flexDirection: 'row',
        gap: 10,
        marginBottom: 16
    },
    botaoNovo: {
        flex: 1,
        backgroundColor: '#2563eb',
        padding: 13,
        borderRadius: 10,
        alignItems: 'center'
    },
    botaoVoltar: {
        flex: 1,
        backgroundColor: '#64748b',
        padding: 13,
        borderRadius: 10,
        alignItems: 'center'
    },
    textoBotao: {
        color: '#ffffff',
        fontSize: 15,
        fontWeight: 'bold'
    },
    total: {
        color: '#cbd5e1',
        fontSize: 15,
        marginBottom: 12
    },
    loading: {
        marginTop: 40
    },
    semDados: {
        color: '#cbd5e1',
        fontSize: 16,
        textAlign: 'center',
        marginTop: 40
    },
    cardAluno: {
        backgroundColor: '#ffffff',
        borderRadius: 18,
        padding: 18,
        marginBottom: 14,
        elevation: 5
    },
    cardLinhaTopo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10
    },
    nomeAluno: {
        flex: 1,
        color: '#0f172a',
        fontSize: 20,
        fontWeight: 'bold'
    },
    status: {
        backgroundColor: '#dcfce7',
        color: '#166534',
        paddingVertical: 5,
        paddingHorizontal: 10,
        borderRadius: 20,
        fontSize: 13,
        fontWeight: 'bold'
    },
    infoAluno: {
        color: '#475569',
        fontSize: 15,
        marginBottom: 4
    },
    botaoExcluir: {
        backgroundColor: '#ef4444',
        padding: 12,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 12
    }
})

export default ConsultaAlunosScreen