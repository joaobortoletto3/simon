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
import { Usuario } from '../types/Usuario'

function LoginScreen({ navigation }: any) {

    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')
    const [carregando, setCarregando] = useState(false)

    async function login() {

        if (!email || !senha) {
            Alert.alert('Atenção', 'Preencha email e senha')
            return
        }

        try {
            setCarregando(true)

            const usuario: Usuario = {
                senha,
                pessoa: {
                    email
                }
            }

            const response = await api.post(
                '/usuario/login',
                usuario
            )

            Alert.alert('Resposta da API', String(response.data))

            if (response.data === 'Login realizado') {
                navigation.navigate('Home')
            }

        } catch (error: any) {

            console.log('STATUS:', error.response?.status)
            console.log('DATA:', error.response?.data)
            console.log('MESSAGE:', error.message)

            Alert.alert(
                'Erro',
                error.response?.data?.message ||
                error.response?.data ||
                'Não foi possível conectar com a API'
            )

        } finally {
            setCarregando(false)
        }
    }

    return (
        <View style={styles.container}>

            <View style={styles.card}>

                <Text style={styles.titulo}>
                    Vida de Aluno 360
                </Text>

                <Text style={styles.subtitulo}>
                    Faça login para continuar
                </Text>

                <TextInput
                    style={styles.input}
                    placeholder="Email"
                    placeholderTextColor="#94a3b8"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={email}
                    onChangeText={setEmail}
                />

                <TextInput
                    style={styles.input}
                    placeholder="Senha"
                    placeholderTextColor="#94a3b8"
                    secureTextEntry
                    value={senha}
                    onChangeText={setSenha}
                />

                <TouchableOpacity
                    style={styles.botao}
                    onPress={login}
                    disabled={carregando}
                >
                    {
                        carregando
                            ? <ActivityIndicator color="#ffffff" />
                            : <Text style={styles.textoBotao}>Entrar</Text>
                    }
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.botaoSecundario}
                    onPress={() => navigation.navigate('CadastroPessoa')}
                >
                    <Text style={styles.textoBotaoSecundario}>
                        Criar conta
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

export default LoginScreen