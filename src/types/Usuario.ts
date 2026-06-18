import { Pessoa } from './Pessoa'

export interface Usuario {
    id?: number
    senha: string
    pessoa: Pessoa
}