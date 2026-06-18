import { useState } from 'react'
import {
    ActivityIndicator,
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native'

import api from '../api/api'
import { Aluno } from '../types/Aluno'

function CadastroAlunoScreen({ navigation }: any) {

    const [nome, setNome] = useState('')
    const [idade, setIdade] = useState('')
    const [email, setEmail] = useState('')
    const [telefone, setTelefone] = useState('')
    const [turma, setTurma] = useState('')
    const [status, setStatus] = useState('Ativo')
    const [carregando, setCarregando] = useState(false)

    async function cadastrarAluno() {

        if (!nome || !idade || !email || !telefone || !turma || !status) {
            Alert.alert('Atenção', 'Preencha todos os campos')
            return
        }

        if (Number(idade) <= 0) {
            Alert.alert('Atenção', 'Informe uma idade válida')
            return
        }

        try {
            setCarregando(true)

            const aluno: Aluno = {
                nome,
                idade: Number(idade),
                email,
                telefone,
                turma,
                status
            }

            await api.post(
                '/alunos',
                aluno
            )

            Alert.alert(
                'Sucesso',
                'Aluno cadastrado com sucesso!'
            )

            setNome('')
            setIdade('')
            setEmail('')
            setTelefone('')
            setTurma('')
            setStatus('Ativo')

            navigation.navigate('ConsultaAlunos')

        } catch (error: any) {

            console.log('STATUS:', error.response?.status)
            console.log('DATA:', error.response?.data)
            console.log('MESSAGE:', error.message)

            Alert.alert(
                'Erro',
                error.response?.data?.message ||
                error.response?.data ||
                'Não foi possível cadastrar o aluno'
            )

        } finally {
            setCarregando(false)
        }
    }

    return (
        <ScrollView contentContainerStyle={styles.container}>

            <View style={styles.topo}>
                <Text style={styles.tituloTopo}>
                    Cadastro de Aluno
                </Text>

                <TouchableOpacity
                    style={styles.botaoVoltarTopo}
                    onPress={() => navigation.navigate('ConsultaAlunos')}
                >
                    <Text style={styles.textoBotao}>
                        Consultar
                    </Text>
                </TouchableOpacity>
            </View>

            <View style={styles.card}>

                <Text style={styles.titulo}>
                    Novo aluno
                </Text>

                <Text style={styles.subtitulo}>
                    Preencha os dados do aluno
                </Text>

                <TextInput
                    style={styles.input}
                    placeholder="Nome do aluno"
                    placeholderTextColor="#94a3b8"
                    value={nome}
                    onChangeText={setNome}
                />

                <TextInput
                    style={styles.input}
                    placeholder="Idade"
                    placeholderTextColor="#94a3b8"
                    keyboardType="numeric"
                    value={idade}
                    onChangeText={setIdade}
                />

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
                    placeholder="Telefone"
                    placeholderTextColor="#94a3b8"
                    keyboardType="phone-pad"
                    value={telefone}
                    onChangeText={setTelefone}
                />

                <TextInput
                    style={styles.input}
                    placeholder="Turma"
                    placeholderTextColor="#94a3b8"
                    value={turma}
                    onChangeText={setTurma}
                />

                <TextInput
                    style={styles.input}
                    placeholder="Status"
                    placeholderTextColor="#94a3b8"
                    value={status}
                    onChangeText={setStatus}
                />

                <TouchableOpacity
                    style={styles.botao}
                    onPress={cadastrarAluno}
                    disabled={carregando}
                >
                    {
                        carregando
                            ? <ActivityIndicator color="#ffffff" />
                            : <Text style={styles.textoBotao}>Cadastrar aluno</Text>
                    }
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.botaoSecundario}
                    onPress={() => navigation.navigate('ConsultaAlunos')}
                >
                    <Text style={styles.textoBotaoSecundario}>
                        Voltar para consulta
                    </Text>
                </TouchableOpacity>

            </View>

        </ScrollView>
    )
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        backgroundColor: '#0f172a',
        padding: 24
    },
    topo: {
        marginTop: 30,
        marginBottom: 24,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    tituloTopo: {
        color: '#ffffff',
        fontSize: 26,
        fontWeight: 'bold'
    },
    botaoVoltarTopo: {
        backgroundColor: '#64748b',
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 10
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
        backgroundColor: '#2563eb',
        padding: 14,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 8
    },
    textoBotao: {
        color: '#ffffff',
        fontSize: 15,
        fontWeight: 'bold'
    },
    botaoSecundario: {
        padding: 12,
        alignItems: 'center'
    },
    textoBotaoSecundario: {
        color: '#2563eb',
        fontSize: 15,
        fontWeight: 'bold'
    }
})

export default CadastroAlunoScreen