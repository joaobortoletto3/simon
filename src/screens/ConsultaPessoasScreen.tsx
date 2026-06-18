import { useCallback, useState } from 'react'
import {
    ActivityIndicator,
    Alert,
    FlatList,
    RefreshControl,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native'
import { useFocusEffect } from '@react-navigation/native'

import api from '../api/api'
import type { Pessoa } from '../types/Pessoa'

function ConsultaPessoasScreen({ navigation }: any) {
    const [pessoas, setPessoas] = useState<Pessoa[]>([])
    const [carregando, setCarregando] = useState(true)
    const [atualizando, setAtualizando] = useState(false)

    const buscarPessoas = useCallback(async () => {
        try {
            const response = await api.get('/pessoas')
            setPessoas(response.data)
        } catch (error: any) {
            console.log(error)

            Alert.alert(
                'Erro',
                error.response?.data?.message ||
                'Não foi possível carregar as pessoas'
            )
        } finally {
            setCarregando(false)
            setAtualizando(false)
        }
    }, [])

    useFocusEffect(
        useCallback(() => {
            buscarPessoas()
        }, [buscarPessoas])
    )

    function atualizarLista() {
        setAtualizando(true)
        buscarPessoas()
    }

    function editarPessoa(pessoa: Pessoa) {
        navigation.navigate('FormPessoa', {
            id: pessoa.id
        })
    }

    function confirmarExclusao(pessoa: Pessoa) {
        Alert.alert(
            'Excluir pessoa',
            `Deseja realmente excluir ${pessoa.nome}?`,
            [
                {
                    text: 'Cancelar',
                    style: 'cancel'
                },
                {
                    text: 'Excluir',
                    style: 'destructive',
                    onPress: () => excluirPessoa(pessoa)
                }
            ]
        )
    }

    async function excluirPessoa(pessoa: Pessoa) {
        if (!pessoa.id) {
            return
        }

        try {
            await api.delete(`/pessoas/${pessoa.id}`)

            Alert.alert('Sucesso', 'Pessoa excluída com sucesso')
            buscarPessoas()

        } catch (error: any) {
            console.log(error)

            Alert.alert(
                'Não foi possível excluir',
                error.response?.data?.message ||
                'A pessoa pode estar vinculada a um usuário ou aluno.'
            )
        }
    }

    function renderizarPessoa({ item }: { item: Pessoa }) {
        return (
            <View style={styles.card}>
                <View style={styles.avatar}>
                    <Text style={styles.avatarTexto}>
                        {item.nome?.charAt(0).toUpperCase() || '?'}
                    </Text>
                </View>

                <View style={styles.dados}>
                    <Text style={styles.nome}>
                        {item.nome}
                    </Text>

                    <Text style={styles.informacao}>
                        {item.email}
                    </Text>

                    <Text style={styles.informacao}>
                        Idade: {item.idade || 'Não informada'}
                    </Text>

                    <Text style={styles.informacao}>
                        Telefone: {item.telefone || 'Não informado'}
                    </Text>

                    <View style={styles.acoes}>
                        <TouchableOpacity
                            style={styles.botaoEditar}
                            onPress={() => editarPessoa(item)}
                        >
                            <Text style={styles.textoBotao}>
                                Editar
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.botaoExcluir}
                            onPress={() => confirmarExclusao(item)}
                        >
                            <Text style={styles.textoBotao}>
                                Excluir
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        )
    }

    if (carregando) {
        return (
            <View style={styles.centralizado}>
                <ActivityIndicator size="large" color="#4f46e5" />

                <Text style={styles.textoCarregando}>
                    Carregando pessoas...
                </Text>
            </View>
        )
    }

    return (
        <View style={styles.container}>
            <View style={styles.cabecalho}>
                <View>
                    <Text style={styles.titulo}>
                        Pessoas
                    </Text>

                    <Text style={styles.subtitulo}>
                        {pessoas.length} pessoa(s) cadastrada(s)
                    </Text>
                </View>

                <TouchableOpacity
                    style={styles.botaoAdicionar}
                    onPress={() => navigation.navigate('FormPessoa')}
                >
                    <Text style={styles.textoAdicionar}>
                        + Nova
                    </Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={pessoas}
                keyExtractor={(item) => String(item.id)}
                renderItem={renderizarPessoa}
                contentContainerStyle={
                    pessoas.length === 0
                        ? styles.listaVazia
                        : styles.lista
                }
                refreshControl={
                    <RefreshControl
                        refreshing={atualizando}
                        onRefresh={atualizarLista}
                        colors={['#4f46e5']}
                    />
                }
                ListEmptyComponent={
                    <View style={styles.vazio}>
                        <Text style={styles.vazioIcone}>👤</Text>

                        <Text style={styles.vazioTitulo}>
                            Nenhuma pessoa cadastrada
                        </Text>

                        <Text style={styles.vazioTexto}>
                            Toque em “Nova” para realizar o primeiro cadastro.
                        </Text>
                    </View>
                }
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f1f5f9'
    },
    centralizado: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f1f5f9'
    },
    textoCarregando: {
        marginTop: 12,
        color: '#64748b'
    },
    cabecalho: {
        paddingTop: 55,
        paddingHorizontal: 22,
        paddingBottom: 22,
        backgroundColor: '#4f46e5',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    titulo: {
        color: '#ffffff',
        fontSize: 28,
        fontWeight: 'bold'
    },
    subtitulo: {
        color: '#e0e7ff',
        fontSize: 14,
        marginTop: 4
    },
    botaoAdicionar: {
        backgroundColor: '#ffffff',
        paddingVertical: 11,
        paddingHorizontal: 17,
        borderRadius: 12
    },
    textoAdicionar: {
        color: '#4f46e5',
        fontWeight: 'bold',
        fontSize: 15
    },
    lista: {
        padding: 18
    },
    listaVazia: {
        flexGrow: 1
    },
    card: {
        backgroundColor: '#ffffff',
        borderRadius: 18,
        padding: 18,
        marginBottom: 14,
        flexDirection: 'row',
        elevation: 3
    },
    avatar: {
        width: 54,
        height: 54,
        borderRadius: 27,
        backgroundColor: '#e0e7ff',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 14
    },
    avatarTexto: {
        color: '#4f46e5',
        fontSize: 22,
        fontWeight: 'bold'
    },
    dados: {
        flex: 1
    },
    nome: {
        color: '#0f172a',
        fontSize: 19,
        fontWeight: 'bold',
        marginBottom: 5
    },
    informacao: {
        color: '#64748b',
        fontSize: 14,
        marginBottom: 3
    },
    acoes: {
        flexDirection: 'row',
        gap: 10,
        marginTop: 14
    },
    botaoEditar: {
        flex: 1,
        backgroundColor: '#2563eb',
        padding: 10,
        borderRadius: 9,
        alignItems: 'center'
    },
    botaoExcluir: {
        flex: 1,
        backgroundColor: '#ef4444',
        padding: 10,
        borderRadius: 9,
        alignItems: 'center'
    },
    textoBotao: {
        color: '#ffffff',
        fontWeight: 'bold'
    },
    vazio: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 30
    },
    vazioIcone: {
        fontSize: 55,
        marginBottom: 12
    },
    vazioTitulo: {
        color: '#0f172a',
        fontSize: 20,
        fontWeight: 'bold',
        textAlign: 'center'
    },
    vazioTexto: {
        color: '#64748b',
        textAlign: 'center',
        lineHeight: 21,
        marginTop: 8
    }
})

export default ConsultaPessoasScreen