import { useRouter } from 'expo-router'
import HomeScreen from '../screens/HomeScreen'

export default function Home() {

    const router = useRouter()

    const navigation = {
        navigate: (rota: string) => {
            if (rota === 'Login') {
                router.replace('/')
            }
        }
    }

    return <HomeScreen navigation={navigation} />
}