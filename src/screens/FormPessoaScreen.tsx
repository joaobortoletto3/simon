import { useEffect, useState } from 'react'
import {
    ActivityIndicator,
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native'

import api from '../api/api'

function FormPessoaScreen({ navigation, route }: any) {
    const id = route.params?.id
    const editando = Boolean(id)

    const [nome, setNome] = useState('')
    const [idade, setIdade] = useState('')
    const [email, setEmail] = useState('')
    const [telefone, setTelefone] = useState('')
    const [carregando, setCarregando] = useState(false)
    const [buscando, setBuscando] = useState(editando)

    useEffect(() => {
        if (id) {
            buscarPessoa()
        }
    }, [id])

    async function buscarPessoa() {
        try {
            const response = await api.get(`/pessoas/${id}`)
            const pessoa = response.data

            setNome(pessoa.nome || '')
            setIdade(pessoa.idade ? String(pessoa.idade) : '')
            setEmail(pessoa.email || '')
            setTelefone(pessoa.telefone || '')

        } catch (error) {
            console.log(error)
            Alert.alert('Erro', 'Não foi possível carregar a pessoa')
            navigation.goBack()

        } finally {
            setBuscando(false)
        }
    }

    async function salvarPessoa() {
        if (!nome.trim() || !email.trim()) {
            Alert.alert('Atenção', 'Preencha o nome e o email')
            return
        }

        if (idade && Number(idade) <= 0) {
            Alert.alert('Atenção', 'Informe uma idade válida')
            return
        }

        const pessoa = {
            nome: nome.trim(),
            idade: idade ? Number(idade) : null,
            email: email.trim().toLowerCase(),
            telefone: telefone.trim()
        }

        try {
            setCarregando(true)

            if (editando) {
                await api.put(`/pessoas/${id}`, pessoa)
            } else {
                await api.post('/pessoas', pessoa)
            }

            Alert.alert(
                'Sucesso',
                editando
                    ? 'Pessoa atualizada com sucesso!'
                    : 'Pessoa cadastrada com sucesso!',
                [
                    {
                        text: 'OK',
                        onPress: () => navigation.goBack()
                    }
                ]
            )

        } catch (error: any) {
            console.log(error)

            Alert.alert(
                'Erro ao salvar',
                error.response?.data?.message ||
                'Verifique se o email já está cadastrado.'
            )

        } finally {
            setCarregando(false)
        }
    }

    if (buscando) {
        return (
            <View style={styles.centralizado}>
                <ActivityIndicator size="large" color="#4f46e5" />
            </View>
        )
    }

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <ScrollView
                contentContainerStyle={styles.conteudo}
                keyboardShouldPersistTaps="handled"
            >
                <View style={styles.cabecalho}>
                    <TouchableOpacity
                        style={styles.botaoVoltar}
                        onPress={() => navigation.goBack()}
                    >
                        <Text style={styles.textoVoltar}>‹</Text>
                    </TouchableOpacity>

                    <View>
                        <Text style={styles.titulo}>
                            {editando ? 'Editar pessoa' : 'Nova pessoa'}
                        </Text>

                        <Text style={styles.subtitulo}>
                            Preencha os dados pessoais
                        </Text>
                    </View>
                </View>

                <View style={styles.card}>
                    <Text style={styles.label}>Nome completo *</Text>

                    <TextInput
                        style={styles.input}
                        placeholder="Digite o nome completo"
                        placeholderTextColor="#94a3b8"
                        value={nome}
                        onChangeText={setNome}
                        editable={!carregando}
                    />

                    <Text style={styles.label}>Idade</Text>

                    <TextInput
                        style={styles.input}
                        placeholder="Digite a idade"
                        placeholderTextColor="#94a3b8"
                        keyboardType="numeric"
                        value={idade}
                        onChangeText={setIdade}
                        editable={!carregando}
                    />

                    <Text style={styles.label}>Email *</Text>

                    <TextInput
                        style={styles.input}
                        placeholder="exemplo@email.com"
                        placeholderTextColor="#94a3b8"
                        keyboardType="email-address"
                        autoCapitalize="none"
                        autoCorrect={false}
                        value={email}
                        onChangeText={setEmail}
                        editable={!carregando}
                    />

                    <Text style={styles.label}>Telefone</Text>

                    <TextInput
                        style={styles.input}
                        placeholder="(00) 00000-0000"
                        placeholderTextColor="#94a3b8"
                        keyboardType="phone-pad"
                        value={telefone}
                        onChangeText={setTelefone}
                        editable={!carregando}
                    />

                    <TouchableOpacity
                        style={[
                            styles.botaoSalvar,
                            carregando && styles.botaoDesabilitado
                        ]}
                        onPress={salvarPessoa}
                        disabled={carregando}
                    >
                        {carregando ? (
                            <ActivityIndicator color="#ffffff" />
                        ) : (
                            <Text style={styles.textoSalvar}>
                                {editando
                                    ? 'Salvar alterações'
                                    : 'Cadastrar pessoa'}
                            </Text>
                        )}
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.botaoCancelar}
                        onPress={() => navigation.goBack()}
                        disabled={carregando}
                    >
                        <Text style={styles.textoCancelar}>
                            Cancelar
                        </Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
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
    conteudo: {
        flexGrow: 1,
        padding: 22,
        paddingTop: 55
    },
    cabecalho: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 24
    },
    botaoVoltar: {
        width: 45,
        height: 45,
        borderRadius: 12,
        backgroundColor: '#4f46e5',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 14
    },
    textoVoltar: {
        color: '#ffffff',
        fontSize: 35,
        lineHeight: 38
    },
    titulo: {
        color: '#0f172a',
        fontSize: 25,
        fontWeight: 'bold'
    },
    subtitulo: {
        color: '#64748b',
        marginTop: 3
    },
    card: {
        backgroundColor: '#ffffff',
        padding: 22,
        borderRadius: 20,
        elevation: 4
    },
    label: {
        color: '#334155',
        fontSize: 14,
        fontWeight: 'bold',
        marginBottom: 7
    },
    input: {
        height: 52,
        backgroundColor: '#f8fafc',
        borderWidth: 1,
        borderColor: '#e2e8f0',
        borderRadius: 11,
        paddingHorizontal: 14,
        color: '#0f172a',
        fontSize: 15,
        marginBottom: 17
    },
    botaoSalvar: {
        height: 52,
        backgroundColor: '#4f46e5',
        borderRadius: 11,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 7
    },
    botaoDesabilitado: {
        opacity: 0.7
    },
    textoSalvar: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: 'bold'
    },
    botaoCancelar: {
        height: 48,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 8
    },
    textoCancelar: {
        color: '#64748b',
        fontSize: 15,
        fontWeight: 'bold'
    }
})

export default FormPessoaScreen