import { useRouter } from 'expo-router'
import LoginScreen from '../screens/LoginScreen'

export default function Index() {

    const router = useRouter()

    const navigation = {
        navigate: (rota: string) => {
            if (rota === 'Home') {
                router.push('/home')
            }
        }
    }

    return <LoginScreen navigation={navigation} />
}