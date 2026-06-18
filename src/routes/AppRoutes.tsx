import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'

import LoginScreen from '../screens/LoginScreen'
import HomeScreen from '../screens/HomeScreen'
import CadastroPessoaScreen from '../screens/CadastroPessoaScreen'

import ConsultaPessoasScreen from '../screens/ConsultaPessoasScreen'
import FormPessoaScreen from '../screens/FormPessoaScreen'

import CadastroAlunoScreen from '../screens/CadastroAlunoScreen'
import ConsultaAlunosScreen from '../screens/ConsultaAlunosScreen'

export type RootStackParamList = {
    Login: undefined
    Home: undefined

    CadastroPessoa: undefined

    ConsultaPessoas: undefined
    FormPessoa: {
        id?: number
    } | undefined

    CadastroAluno: undefined
    ConsultaAlunos: undefined
}

const Stack = createNativeStackNavigator<RootStackParamList>()

function AppRoutes() {
    return (
        <NavigationContainer>
            <Stack.Navigator
                initialRouteName="Login"
                screenOptions={{
                    headerShown: false,
                    animation: 'slide_from_right'
                }}
            >
                <Stack.Screen
                    name="Login"
                    component={LoginScreen}
                />

                <Stack.Screen
                    name="CadastroPessoa"
                    component={CadastroPessoaScreen}
                />

                <Stack.Screen
                    name="Home"
                    component={HomeScreen}
                />

                <Stack.Screen
                    name="ConsultaPessoas"
                    component={ConsultaPessoasScreen}
                />

                <Stack.Screen
                    name="FormPessoa"
                    component={FormPessoaScreen}
                />

                <Stack.Screen
                    name="ConsultaAlunos"
                    component={ConsultaAlunosScreen}
                />

                <Stack.Screen
                    name="CadastroAluno"
                    component={CadastroAlunoScreen}
                />
            </Stack.Navigator>
        </NavigationContainer>
    )
}

export default AppRoutes