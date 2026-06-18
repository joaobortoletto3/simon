import { useState } from 'react'
import {
    ActivityIndicator,
    Alert,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native'

import api from '../api/api'

function CadastroPessoaScreen({ navigation }: any) {
    const [nome, setNome] = useState('')
    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')
    const [carregando, setCarregando] = useState(false)

    async function cadastrarPessoa() {
        if (!nome.trim() || !email.trim() || !senha.trim()) {
            Alert.alert('Atenção', 'Preencha todos os campos')
            return
        }

        try {
            setCarregando(true)

            // Primeiro cadastra a pessoa no banco
            const pessoaResponse = await api.post('/pessoas', {
                nome: nome.trim(),
                email: email.trim().toLowerCase(),
                idade: null,
                telefone: ''
            })

            const pessoaId = pessoaResponse.data.id

            // Depois cria o usuário vinculado à pessoa
            const usuarioResponse = await api.post('/usuario/cadastrar', {
                senha,
                pessoa: {
                    id: pessoaId
                }
            })

            Alert.alert(
                'Sucesso',
                String(usuarioResponse.data),
                [
                    {
                        text: 'Entrar',
                        onPress: () => navigation.navigate('Login')
                    }
                ]
            )

            setNome('')
            setEmail('')
            setSenha('')

        } catch (error: any) {
            console.log('STATUS:', error.response?.status)
            console.log('DATA:', error.response?.data)
            console.log('MESSAGE:', error.message)

            const mensagem =
                typeof error.response?.data === 'string'
                    ? error.response.data
                    : error.response?.data?.message ||
                      'Não foi possível realizar o cadastro'

            Alert.alert('Erro', mensagem)

        } finally {
            setCarregando(false)
        }
    }

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.titulo}>
                    Criar conta
                </Text>

                <Text style={styles.subtitulo}>
                    Cadastre-se para acessar o sistema
                </Text>

                <TextInput
                    style={styles.input}
                    placeholder="Nome"
                    placeholderTextColor="#94a3b8"
                    value={nome}
                    onChangeText={setNome}
                    editable={!carregando}
                />

                <TextInput
                    style={styles.input}
                    placeholder="Email"
                    placeholderTextColor="#94a3b8"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                    value={email}
                    onChangeText={setEmail}
                    editable={!carregando}
                />

                <TextInput
                    style={styles.input}
                    placeholder="Senha"
                    placeholderTextColor="#94a3b8"
                    secureTextEntry
                    value={senha}
                    onChangeText={setSenha}
                    editable={!carregando}
                />

                <TouchableOpacity
                    style={[
                        styles.botao,
                        carregando && styles.botaoDesabilitado
                    ]}
                    onPress={cadastrarPessoa}
                    disabled={carregando}
                >
                    {carregando ? (
                        <ActivityIndicator color="#ffffff" />
                    ) : (
                        <Text style={styles.textoBotao}>
                            Cadastrar
                        </Text>
                    )}
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.botaoSecundario}
                    onPress={() => navigation.navigate('Login')}
                    disabled={carregando}
                >
                    <Text style={styles.textoBotaoSecundario}>
                        Já tenho conta
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#4f46e5',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24
    },
    card: {
        width: '100%',
        backgroundColor: '#ffffff',
        borderRadius: 20,
        padding: 28,
        gap: 14,
        elevation: 8
    },
    titulo: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#111827',
        textAlign: 'center'
    },
    subtitulo: {
        fontSize: 15,
        color: '#64748b',
        textAlign: 'center',
        marginBottom: 10
    },
    input: {
        backgroundColor: '#f1f5f9',
        borderRadius: 10,
        padding: 14,
        fontSize: 16,
        color: '#111827'
    },
    botao: {
        backgroundColor: '#4f46e5',
        padding: 14,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 8
    },
    botaoDesabilitado: {
        opacity: 0.7
    },
    textoBotao: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: 'bold'
    },
    botaoSecundario: {
        padding: 12,
        alignItems: 'center'
    },
    textoBotaoSecundario: {
        color: '#4f46e5',
        fontSize: 15,
        fontWeight: 'bold'
    }
})

export default CadastroPessoaScreen